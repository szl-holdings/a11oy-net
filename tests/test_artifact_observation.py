# SPDX-License-Identifier: Apache-2.0
"""Offline direct regression tests for versioned, non-authoritative catalog claims."""
import copy
import importlib.util
from pathlib import Path
import unittest

def load(name):
    spec = importlib.util.spec_from_file_location(name, Path(__file__).resolve().parents[1]/"scripts"/(name+".py"))
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module

g=load("generate_hf_inventory")
c=load("check_proof_surface")

class ArtifactTests(unittest.TestCase):
    def setUp(self):
        self.raw = [
            {"id":"SZLHOLDINGS/fixture-a","sha":"a"*40,"private":False,"siblings":[{"rfilename":"adapter_model.safetensors"}]},
            {"id":"SZLHOLDINGS/fixture-b","sha":"b"*40,"private":False,"siblings":[{"rfilename":"README.md"}]},
            {"id":"SZLHOLDINGS/fixture-c","sha":"c"*40,"private":False,"siblings":[{"rfilename":"model.npz"}]},
        ]
        self.prior={"classes":dict.fromkeys(g.CLASS_ORDER, "fixture"), "models":[]}
        self.inv={"counts":{"models":3,"datasets":0,"spaces":0,"kernels":0},"observed_at":"2026-01-01T00:00:00Z"}
        self.rows=[g.model_row(x) for x in self.raw]
        self.out=g.build_models_contract(self.prior,self.raw,self.inv)
    def check(self):
        c.check_artifact_projection(self.out,self.rows,g)
    def test_generated_contract(self):
        self.check()
        self.assertEqual(self.out["models"][0]["artifact_observation"]["candidates"][0]["kind"],"ADAPTER_FILENAME")
        self.assertEqual(self.out["models"][1]["artifact_observation"]["candidate_presence"],"NO_CANDIDATE_LISTED")
        self.assertEqual(self.out["models"][2]["artifact_observation"]["candidates"][0]["kind"],"NPZ_ARRAY_FILENAME")
        self.assertTrue(self.out["models"][2]["trained"]) # legacy compatibility only
        self.assertTrue(all(r["artifact_observation"]["training_evidence"]=="UNKNOWN" for r in self.out["models"]))
    def test_stale_revision(self):
        self.rows[0]["repository_sha"]="f"*40
        with self.assertRaises(ValueError): self.check()
    def test_missing_projection(self):
        del self.out["models"][0]["artifact_observation"]
        with self.assertRaises(ValueError): self.check()
    def test_reject_promoted_evidence(self):
        self.out["models"][0]["artifact_observation"]["production_authorized"]=True
        with self.assertRaises(ValueError): self.check()
    def test_partial_markers(self):
        del self.out["artifact_evidence_schema"]
        with self.assertRaises(ValueError): self.check()
    def test_intact_legacy(self):
        del self.out["artifact_evidence_schema"]; del self.out["legacy_trained_semantics"]
        for row in self.out["models"]: del row["artifact_observation"]
        self.check()
    def test_zero_and_malformed_revision(self):
        for bad in ("0"*40,None,True,"a"*7,"A"*40):
            self.assertIsNone(g.artifact_observation(["q.gguf"],bad)["repository_revision"])
    def test_trained_legacy_not_quality(self):
        for row in self.out["models"]:
            for key in ("evaluation_verified","runtime_verified","production_authorized"):
                self.assertIs(row["artifact_observation"][key], False)
    def test_deterministic_no_mutation(self):
        snap=copy.deepcopy((self.raw,self.prior,self.inv))
        self.assertEqual(g.build_models_contract(self.prior,self.raw,self.inv),self.out)
        self.assertEqual((self.raw,self.prior,self.inv),snap)
    def test_mixed_candidates(self):
        a=g.artifact_observation(["q.gguf","x.npz","p/adapter_model.bin","large.safetensors"],"d"*40)
        self.assertEqual({x["kind"] for x in a["candidates"]},{"GGUF_FILENAME","NPZ_ARRAY_FILENAME","ADAPTER_FILENAME","WEIGHT_FILENAME_UNQUALIFIED"})
        self.assertEqual(a["training_evidence"],"UNKNOWN")

if __name__=="__main__":
    unittest.main()
