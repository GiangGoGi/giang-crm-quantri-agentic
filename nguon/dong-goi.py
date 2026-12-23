# -*- coding: utf-8 -*-
"""Đóng gói Quản trị hợp nhất thành MỘT file HTML: Giang-CRM-Quan-Tri-Agentic.html
   Gốc là quản trị Giang GoGi (website-redesign/giang-gogi-site, bản đã dựng). Phần AI Agentic ở nguon/agentic-*.js, agentic.css.
   Cách làm: chạy đúng bộ gói của Giang GoGi (nguon/mot-file.py, chế độ quan-tri), chỉ đổi tên, chỗ ra, và chèn thêm phần AI vào trang quản trị.
   python -X utf8 nguon/dong-goi.py                 (máy có Giang Agentic AI đang chạy thì chạy trước: node nguon/lay-agentic.mjs)
   python -X utf8 nguon/dong-goi.py <thư mục giang-gogi-site>"""
import json, re, subprocess, sys
from pathlib import Path
N = Path(__file__).resolve().parent; RA = N.parent
GOC = Path(sys.argv[1]) if len(sys.argv) > 1 and not sys.argv[1].startswith("-") else RA.parent / "giang-gogi-site"
MF = GOC / "nguon" / "mot-file.py"
assert MF.exists(), f"Không thấy bộ gói của Giang GoGi: {MF}"
TEN = "Giang CRM Quản Trị Agentic"; TEP = "Giang-CRM-Quan-Tri-Agentic.html"

# ── 1. Phần AI: cấu hình lấy từ Agentic + biểu tượng + mã, gộp thành một tệp ──
goc = json.loads((N / "agentic-goc.json").read_text(encoding="utf-8"))
bt = json.loads((N / "bieu-tuong-ag.json").read_text(encoding="utf-8"))
gon = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
AG_JS = "/* Quản trị hợp nhất Giang CRM · phần AI Agentic. Tệp tự sinh từ nguon/agentic-*.js, đừng sửa tay. */\nwindow.AG_GOC=" + gon(goc) + ";\nwindow.AG_ICON=" + gon(bt) + ";\n" + "\n".join((N / f"agentic-{i}.js").read_text(encoding="utf-8") for i in range(1, 5))
AG_CSS = (N / "agentic.css").read_text(encoding="utf-8")
tam = N / "_agentic-goi.js"; tam.write_text(AG_JS, encoding="utf-8")
r = subprocess.run(["node", "--check", str(tam)], capture_output=True, text=True, encoding="utf-8"); tam.unlink()
if r.returncode: sys.exit("Lỗi cú pháp phần AI:\n" + r.stderr[:1500])

# ── 2. Chạy bộ gói của Giang GoGi với vài chỗ thay ──
src = MF.read_text(encoding="utf-8")
def thay(a, b):
    global src
    assert src.count(a) == 1, ("Bộ gói Giang GoGi đã đổi, không thấy:", a[:80]); src = src.replace(a, b)
thay('RA = G / "xuat-1-file"', f'RA = Path({str(RA)!r})')
thay('doc = lambda p: (G / p).read_text(encoding="utf-8")', 'doc = lambda p: AGT[p] if p in AGT else (G / p).read_text(encoding="utf-8")')
thay('TEN_QT = "GiangGoGi Quản Trị Web LMS"', f'TEN_QT = {TEN!r}')
thay('f = RA / ("GiangGoGi-Quan-Tri-Web-LMS.html" if QT else "Giang-GoGi-full.html")', f'f = RA / {TEP!r}')
# chèn phần AI vào trang quản trị: kiểu sau ht.css, mã ngay sau quan-tri.js (chạy sau khi quản trị đã dựng xong khung)
thay("trang = {f[:-5]: don(doc(f)) for f in dict.fromkeys(TEN)}", """trang = {f[:-5]: don(doc(f)) for f in dict.fromkeys(TEN)}
_q = trang["quan-tri"]
assert _q.count('<link rel="stylesheet" href="assets/ht/ht.css">') == 1 and _q.count('<script src="assets/ht/quan-tri.js"></script>') == 1
_q = _q.replace('<link rel="stylesheet" href="assets/ht/ht.css">', '<link rel="stylesheet" href="assets/ht/ht.css"><link rel="stylesheet" href="assets/ht/agentic.css">')
_q = _q.replace('<script src="assets/ht/quan-tri.js"></script>', '<script src="assets/ht/quan-tri.js"></script><script src="assets/ht/agentic.js"></script>')
_q = _q.replace('content="Trang quản trị Giang GoGi:', 'content="Quản trị hợp nhất Giang CRM: đội AI Agent, chat khách hàng, quảng cáo, cùng')
trang["quan-tri"] = _q""")
g = {"__file__": str(MF), "__name__": "__main__", "AGT": {"assets/ht/agentic.js": AG_JS, "assets/ht/agentic.css": AG_CSS}}
sys.argv = [str(MF), "quan-tri"]
exec(compile(src, str(MF), "exec"), g)

# ── 3. Soát nhanh ──
f = RA / TEP; t = f.read_text(encoding="utf-8")
assert t.count("window.AG_GOC=") == 2, "Phần AI phải có ở trang ngoài và trong kho (khung điện thoại)"
assert f"<title>{TEN}</title>" in t
print(f"Phần AI: {len(goc['agent'])} agent, {len(goc['skill'])} skill, {len(bt)} biểu tượng, {round(len(AG_JS.encode()) / 1024)} KB")
