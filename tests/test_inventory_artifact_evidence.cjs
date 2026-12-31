// SPDX-License-Identifier: Apache-2.0
// Offline DOM contract tests for the actual inventory frontend script.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const {test} = require('node:test');
const code = fs.readFileSync(path.join(__dirname,'../scripts/inventory_cards.js'),'utf8');
const REV='a'.repeat(40);
const ID='SZLHOLDINGS/fixture';
class Element {
  constructor(tag) { this.tag=tag; this.children=[]; this.attrs={}; this._text=''; }
  appendChild(child) { this.children.push(child); return child; }
  setAttribute(key,value) { this.attrs[key]=value; }
  get textContent() { return this._text + this.children.map(c=>c.textContent).join(' '); }
  set textContent(value) { this._text=String(value); this.children=[]; }
  addEventListener(){}
}
function fixtures() {
  const inventory={observed_at:'2026-12-27T00:00:00Z',schema:'szl.public-hf-inventory/v5',counts:{models:1},
    resources:{models:[{id:ID,repository_sha:REV}],datasets:[],spaces:[],buckets:[]}};
  const row={id:ID,class:'TRAINED_WEIGHTS',files:1,trained:true,weights:['model.gguf'],
    artifact_observation:{repository_revision:REV,candidate_presence:'CANDIDATE_LISTED',
      candidates:[{path:'model.gguf',kind:'GGUF_FILENAME'}],training_evidence:'UNKNOWN',
      evaluation_verified:false,runtime_verified:false,production_authorized:false}};
  const contract={captured_at:inventory.observed_at,artifact_evidence_schema:'szl.public-artifact-observation/v1',
    legacy_trained_semantics:'DEPRECATED_FILENAME_CLASS_ONLY_NOT_TRAINING_EVIDENCE',models:[row],
    classes:{TRAINED_WEIGHTS:'Fully trained production model'}};
  return {inventory,contract,row};
}
async function render({inventory,contract}, inspect) {
  const root=new Element('main');
  const document={getElementById:id=>id==='inventory-cards'?root:null,createElement:tag=>new Element(tag)};
  const fetch=async url=>({ok:true,json:async()=>url==='/public-inventory.json'?inventory:contract});
  vm.runInNewContext(code,{document,fetch,Date,Promise,Set,Number,Object,Array,isFinite});
  await new Promise(resolve=>setImmediate(resolve));
  if (inspect) inspect(root);
  return root.textContent;
}
test('valid exact observation is descriptive, not training',async()=>{
  const out=await render(fixtures());
  assert.match(out,/ARTIFACT CANDIDATES/);
  assert.match(out,/1 candidate filenames/);
  assert.match(out,/Training, evaluation and runtime are unverified/);
  assert.doesNotMatch(out,/Fully trained|TRAINED_WEIGHTS/);
});
test('legacy neutral label',async()=>{
  const f=fixtures();delete f.contract.artifact_evidence_schema;delete f.contract.legacy_trained_semantics;delete f.row.artifact_observation;
  const out=await render(f);assert.match(out,/LEGACY CLASS ONLY/);assert.doesNotMatch(out,/TRAINED_WEIGHTS|Fully trained/);
});
test('mismatched revision held',async()=>{
  const f=fixtures();f.row.artifact_observation.repository_revision='b'.repeat(40);
  const out=await render(f);assert.match(out,/EVIDENCE UNAVAILABLE/);assert.doesNotMatch(out,/1 candidate filenames/);
});
test('mismatched capture held',async()=>{
  const f=fixtures();f.contract.captured_at='2026-12-26T00:00:00Z';
  assert.match(await render(f),/EVIDENCE UNAVAILABLE/);
});
test('positive authority claims rejected',async()=>{
  const f=fixtures();f.row.artifact_observation.production_authorized=true;
  assert.match(await render(f),/EVIDENCE UNAVAILABLE/);
});
test('partial marker rejected',async()=>{
  const f=fixtures();delete f.contract.artifact_evidence_schema;
  assert.match(await render(f),/EVIDENCE UNAVAILABLE/);
});
test('duplicate row rejected',async()=>{
  const f=fixtures();f.contract.models.push(f.row);
  assert.match(await render(f),/EVIDENCE UNAVAILABLE/);
});
test('mismatched filenames rejected',async()=>{
  const f=fixtures();f.row.weights=['other.gguf'];
  assert.match(await render(f),/EVIDENCE UNAVAILABLE/);
});
test('no candidate preserves known lack of listed filenames',async()=>{
  const f=fixtures();f.row.weights=[];f.row.artifact_observation.candidates=[];f.row.artifact_observation.candidate_presence='NO_CANDIDATE_LISTED';
  const out=await render(f);assert.match(out,/NO CANDIDATE LISTED/);assert.match(out,/0 candidate filenames/);
});
test('unknown contract held',async()=>{
  const f=fixtures();f.contract=null;assert.match(await render(f),/EVIDENCE UNAVAILABLE/);
});
test('backend-generated observation renders end-to-end',async()=>{
  const {execFileSync}=require('node:child_process');
  const generator=path.join(__dirname,'../scripts/generate_hf_inventory.py');
  const py=`
import importlib.util,json,sys
spec=importlib.util.spec_from_file_location("gen",sys.argv[1])
g=importlib.util.module_from_spec(spec);spec.loader.exec_module(g)
item={"id":"SZLHOLDINGS/fixture","sha":"a"*40,"private":False,"siblings":[{"rfilename":"adapter_model.safetensors"}]}
counts={"models":1,"datasets":0,"spaces":0,"kernels":0}
inventory={"observed_at":"2026-12-27T00:00:00Z","counts":counts,"resources":{"models":[g.model_row(item)],"datasets":[],"spaces":[],"buckets":[]}}
contract=g.build_models_contract({"models":[],"classes":dict.fromkeys(g.CLASS_ORDER,"fixture")},[item],inventory)
print(json.dumps({"inventory":inventory,"contract":contract}))
`;
  const actual=JSON.parse(execFileSync('python3',['-c',py,generator],{encoding:'utf8'}));
  const out=await render(actual);
  assert.match(out,/ARTIFACT CANDIDATES/);assert.match(out,/1 candidate filenames/);
  assert.doesNotMatch(out,/TRAINED_WEIGHTS|Fully trained/);
});

test('kernel and collection cards use public paths and keep item details out of the page', async()=>{
  const f=fixtures();
  f.inventory.resources.kernels=[{id:'SZLHOLDINGS/fast-kernel',supported_driver_families:['cpu','cuda'],
    repository_sha:REV,hub_url:'https://example.invalid/wrong'}];
  f.inventory.resources.collections=[{slug:'SZLHOLDINGS/reading-list',title:'Reading list',
    item_count:1,items:[{id:'never-print-members'}]}];
  function links(el){return [el.href,...el.children.flatMap(links)].filter(Boolean);}
  const out=await render(f,root=>{
    const actual=links(root);
    assert.equal(actual.filter(url=>url==='https://huggingface.co/kernels/SZLHOLDINGS/fast-kernel').length,1);
    assert.equal(actual.filter(url=>url==='https://huggingface.co/collections/SZLHOLDINGS/reading-list').length,1);
    assert.ok(actual.every(url=>new URL(url).origin==='https://huggingface.co'));
  });
  assert.match(out,/fast-kernel/);
  assert.match(out,/cpu, cuda/);
  assert.match(out,/Reading list/);
  assert.match(out,/1 listed item\b/);
  assert.doesNotMatch(out,/never-print-members/);
});

test('hidden or malformed entries do not erase the model cards',async()=>{
  const f=fixtures();
  f.inventory.resources.kernels=[null,{id:'SZLHOLDINGS/blocked',private:true},
    {id:'SZLHOLDINGS/hidden',private:'true'},{id:'SZLHOLDINGS/killinchu-sample'},
    {id:'SZLHOLDINGS/../bad'}, {id:'other/other-owner'}];
  f.inventory.resources.collections=[{slug:'SZLHOLDINGS/private-list',title:'private list',private:true},
    {slug:'SZLHOLDINGS/safe',title:'Killinchu sample'},{slug:'SZLHOLDINGS/list',title:'My list',item_count:-1}];
  const out=await render(f);
  assert.doesNotMatch(out,/blocked|hidden|killinchu|other-owner|bad|private list/i);
  assert.match(out,/ARTIFACT CANDIDATES/);
  assert.match(out,/Item count unavailable/);
  f.inventory.resources.kernels={};
  f.inventory.resources.collections=null;
  assert.match(await render(f),/ARTIFACT CANDIDATES/);
});

test('space stage without interpretation remains honestly reported',async()=>{
  const f=fixtures();
  f.inventory.resources.spaces=[{id:'SZLHOLDINGS/stage-only',repository_sha:REV,runtime:{stage:'RUNNING'}}];
  const out=await render(f);
  assert.match(out,/stage RUNNING/);
  assert.match(out,/Provider-reported stage in the dated snapshot/);
  assert.doesNotMatch(out,/No runtime stage was captured/);
});
test('space interpretation without stage does not claim reported stage',async()=>{
  const f=fixtures();
  f.inventory.resources.spaces=[{id:'SZLHOLDINGS/annotation-only',repository_sha:REV,runtime:{interpretation:'snapshot'}}];
  const out=await render(f);
  assert.match(out,/No runtime stage was captured/);
  assert.doesNotMatch(out,/Provider-reported stage in the dated snapshot/);
});
test('space invalid stage is unavailable rather than fabricated',async()=>{
  const f=fixtures();
  f.inventory.resources.spaces=[{id:'SZLHOLDINGS/nonstring-stage',repository_sha:REV,runtime:{stage:123,interpretation:'snapshot'}}];
  const out=await render(f);
  assert.match(out,/No runtime stage was captured/);
  assert.doesNotMatch(out,/stage 123|Provider-reported stage in the dated snapshot/);
});
test('space valid stage with interpretation retains reachability-only boundary',async()=>{
  const f=fixtures();
  f.inventory.resources.spaces=[{id:'SZLHOLDINGS/reported-stage',repository_sha:REV,runtime:{stage:'RUNNING',interpretation:'reachability only'}}];
  const out=await render(f);
  assert.match(out,/stage RUNNING/);
  assert.match(out,/reachability only, never quality or freshness/);
});

test('backend-generated Space without stage renders unavailable end-to-end', async()=>{
  const {execFileSync}=require('node:child_process');
  const generator=path.join(__dirname,'../scripts/generate_hf_inventory.py');
  const py=`
import importlib.util,json,sys
spec=importlib.util.spec_from_file_location("gen",sys.argv[1])
g=importlib.util.module_from_spec(spec);spec.loader.exec_module(g)
item={"id":"SZLHOLDINGS/generated-space","sha":"a"*40,"sdk":"gradio","runtime":{}}
print(json.dumps(g.space_row(item,False)))
`;
  const f=fixtures();
  f.inventory.resources.spaces=[JSON.parse(execFileSync('python3',['-c',py,generator],{encoding:'utf8'}))];
  assert.equal(f.inventory.resources.spaces[0].runtime.observation_state,'STAGE_NOT_REPORTED');
  const out=await render(f);
  assert.match(out,/No runtime stage was captured/);
  assert.doesNotMatch(out,/Provider-reported stage in the dated snapshot/);
});
