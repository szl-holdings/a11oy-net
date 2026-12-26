"""Regression: /status/ exposes header, main, and footer landmarks."""
from html.parser import HTMLParser
from pathlib import Path


class _Landmarks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.stack = []
        self.events = []

    def handle_starttag(self, tag, attrs):
        if tag in {"header", "main", "footer", "nav", "body"}:
            parent = self.stack[-1] if self.stack else None
            self.events.append((tag, dict(attrs), parent))
        if tag not in {"area", "base", "br", "col", "embed", "hr", "img", "input",
                       "link", "meta", "param", "source", "track", "wbr"}:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in self.stack:
            while self.stack:
                popped = self.stack.pop()
                if popped == tag:
                    break


def test_status_has_top_level_header_main_and_footer():
    source = Path(__file__).resolve().parents[1] / "status" / "index.html"
    parser = _Landmarks()
    parser.feed(source.read_text(encoding="utf-8"))
    tags = [tag for tag, _attrs, _parent in parser.events]
    assert "header" in tags
    assert "main" in tags
    assert "footer" in tags
    header = next(event for event in parser.events if event[0] == "header")
    assert header[2] == "body", "header must be a direct child of body to be a banner landmark"
    assert tags.index("header") < tags.index("main")
    nav = next(
        event for event in parser.events
        if event[0] == "nav" and event[1].get("class") == "topbar"
    )
    assert nav[2] == "header"
    assert tags.index("header") < tags.index("nav") < tags.index("main")
