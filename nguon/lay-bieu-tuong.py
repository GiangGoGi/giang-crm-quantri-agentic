# -*- coding: utf-8 -*-
"""Gom biểu tượng phần AI dùng vào nguon/bieu-tuong-ag.json (chạy lại khi thêm biểu tượng mới).
   Lấy trước từ bộ biểu tượng của quản trị Giang GoGi, thiếu thì lấy từ lucide (giấy phép ISC) trong node_modules của Giang Agentic AI.
   python -X utf8 nguon/lay-bieu-tuong.py"""
import json, re, sys
from pathlib import Path
N = Path(__file__).resolve().parent
GOC = Path(sys.argv[1]) if len(sys.argv) > 1 else N.parent.parent / "giang-gogi-site"
LUC = [Path(p) for p in [r"C:\TAKI\taki-agentic-ai\node_modules\.pnpm\lucide-react@0.483.0_react@19.3.0\node_modules\lucide-react\dist\esm\icons", r"C:\TAKI\taki-agentic-ai\node_modules\.pnpm\lucide-react@1.57.0_@types+react@19.3.0_react@19.3.0\node_modules\lucide-react\dist\esm\icons"]]
BT = json.loads((GOC / "nguon/ht/bieu-tuong.json").read_text(encoding="utf-8"))
ma = "".join((N / f).read_text(encoding="utf-8") for f in sorted(N.glob("agentic-*.js")))
ten = set(re.findall(r"ic\('([\w-]+)'", ma)) | set(re.findall(r"""(?:nut|lk)\([^()]*?,\s*'[^']*'\s*,\s*'[^']*'\s*,\s*'([\w-]+)'""", ma)) | set(re.findall(r"\['ai-[\w-]+', '[^']+', '([\w-]+)'", ma))
ten |= {x for x in re.findall(r"'([a-z][a-z0-9-]{1,30})'", ma) if x in BT or any((d / f"{x}{e}").exists() for d in LUC for e in (".js", ".mjs"))}
def luc(n):
    """Đọc hình từ tệp lucide: bản 0.x (__iconNode, .js) hoặc bản 1.x (node, .mjs)."""
    for d in LUC:
        for f in (d / f"{n}.js", d / f"{n}.mjs"):
            if not f.exists(): continue
            t = re.sub(r"\s+", " ", f.read_text(encoding="utf-8"))
            ra = ""
            for tag, at in re.findall(r'\[ ?"(\w+)", ?(\{[^}]*\}) ?\]', t):
                at = dict(re.findall(r'(\w+): "([^"]*)"', at)); at.pop("key", None)
                if at: ra += f"<{tag} " + " ".join(f'{k}="{v}"' for k, v in at.items()) + "/>"
            if ra: return ra
    return None
ra, thieu = {}, []
for n in sorted(ten):
    v = BT.get(n) or luc(n)
    if v: ra[n] = v
    else: thieu.append(n)
(N / "bieu-tuong-ag.json").write_text(json.dumps(ra, ensure_ascii=False, indent=0), encoding="utf-8")
print(f"{len(ra)} biểu tượng" + (f" · không tìm thấy: {', '.join(thieu)}" if thieu else ""))
