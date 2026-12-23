/* ═════ QUẢN TRỊ HỢP NHẤT · phần 1: nối AI Agentic vào quản trị Giang GoGi ═════
   Giang GoGi là gốc. Khóa học, liên hệ, đơn hàng, học viên, vai trò dùng chung kho của quản trị (HT.S).
   Phần riêng của đội AI (agent, tác vụ, nội dung, chat, quảng cáo) nằm ở kho 'ag_kho' trên máy này.
   Cấu hình đội agent (tên, mức tự chủ, skill, luật quảng cáo) lấy từ Giang Agentic AI bằng nguon/lay-agentic.mjs. */
(function () {
'use strict';
const HT = window.HT, UI = window.UI, QT = window.QT, G = window.AG_GOC;
if (!HT || !UI || !QT || !G || !QT.MAN || window.AG) return;
const { esc, ic, so, tien, chip, nut, lk, toast, ve, duong } = UI;
const S = () => HT.S, q = x => HT.coQuyen(x), gio = () => HT.gio(), N = 864e5, H = 36e5;
const { MAN, ALL, V } = QT;

/* ── Biểu tượng riêng của phần AI: thêm vào bộ hình đang có ── */
{ const BT = window.AG_ICON || {}, moi = Object.keys(BT).filter(k => !document.getElementById('i-' + k));
  if (moi.length) document.body.insertAdjacentHTML('afterbegin', '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + moi.map(k => `<symbol id="i-${k}" viewBox="0 0 24 24">${BT[k]}</symbol>`).join('') + '</svg>'); }

/* ── Quyền: 5 nhóm quyền AI thêm vào bảng quyền chung, cấp cho vai trò có sẵn ── */
const PM_AI = [['ai', 'AI: điều hành đội agent', 'view,run,approve,config'], ['aicontent', 'AI: nội dung, video, kênh đăng', 'view,create,publish'], ['aicrm', 'AI: chat, bình luận, Zalo, email', 'view,reply,send'], ['aiads', 'AI: quảng cáo', 'view,run,live'], ['aisys', 'AI: tích hợp, cổng MCP, dừng khẩn cấp', 'view,update,kill']].map(([m, t, a]) => [m, t, a.split(',')]);
PM_AI.forEach(p => { if (!HT.PM.some(x => x[0] === p[0])) { HT.PM.push(p); p[2].forEach(a => HT.QALL.push(p[0] + '.' + a)); } });
const AQ = PM_AI.flatMap(([m, , a]) => a.map(x => m + '.' + x));
const CAP = { chu: AQ, qtv: AQ.filter(x => x !== 'aisys.update'), noidung: ['ai.view', 'ai.run', 'aicontent.view', 'aicontent.create', 'aicontent.publish'], cskh: ['ai.view', 'aicrm.view', 'aicrm.reply', 'aicrm.send', 'aiads.view'], ketoan: ['ai.view', 'aiads.view'], kiemduyet: ['ai.approve', 'aicontent.view', 'aicrm.view'] };
const BAN_Q = 1;
const capQuyen = () => { const s = S(); if (!s || !s.vt || (s.cd && s.cd.agq >= BAN_Q)) return; try { const d = JSON.parse(HT.xuatKho()); d.vt.forEach(v => { const c = CAP[v.id]; if (c) v.q = [...new Set([...(v.q || []), ...c])]; }); d.cd = d.cd || {}; d.cd.agq = BAN_Q; HT.napKho(JSON.stringify(d)); } catch (e) { console.error('Cấp quyền AI:', e); } };
capQuyen(); HT.nghe(() => { if (S() && S().cd && !(S().cd.agq >= BAN_Q)) setTimeout(capQuyen); });

/* ── Menu hợp nhất ── */
const NHOM = [
  ['AI Điều hành', [['ai-dieu-phoi', 'Bản đồ điều phối', 'network', 'ai.view', 'A02', '12 nhóm việc, agent nào làm gì'], ['ai-agent', 'Agent và tác vụ', 'cpu', 'ai.view', 'A06', 'Giao việc, mức tự chủ'], ['ai-duyet', 'Duyệt và phê duyệt', 'circle-check', 'ai.view,ai.approve', 'A08', 'Bài, video, ngân sách chờ Sếp'], ['ai-hoi-dong', 'Hội đồng Agent', 'swords', 'ai.view', 'A07', 'Các agent bàn trước khi làm'], ['ai-dna', 'Mục tiêu và DNA', 'target', 'ai.view', 'A03', 'Thương hiệu, khách, mục tiêu năm'], ['ai-ke-hoach', 'Kế hoạch nội dung', 'calendar-days', 'ai.view', 'A04', 'Lịch đăng theo khóa học'], ['ai-lai-tu-dong', 'Lái tự động', 'plane', 'ai.view', 'A05', 'Tự lên bài mỗi ngày'], ['ai-tri-thuc', 'Kho tri thức và Brain', 'brain', 'ai.view', 'A24', 'Agent đọc gì để trả lời'], ['ai-skill', 'Skill và nhân viên MKT', 'library', 'ai.view', 'A25', 'Skill của phòng marketing']]],
  ['AI Nội dung và kênh', [['ai-noi-dung', 'Nội dung', 'file-text', 'aicontent.view', 'A09', 'Ý tưởng tới bài đã đăng'], ['ai-video', 'Sản xuất video', 'clapperboard', 'aicontent.view', 'A10', 'Video Flow, edit video AI'], ['ai-dang-bai', 'Đăng bài', 'send', 'aicontent.view', 'A11', 'Lịch đăng, bài đã đăng'], ['ai-trinh-sat', 'Trinh sát nội dung', 'telescope', 'aicontent.view', 'A12', 'Bài viral để học công thức'], ['ai-kenh', 'Kênh đăng', 'radio', 'aicontent.view', 'A14', 'Fanpage, TikTok, Zalo OA']]],
  ['AI Chăm khách', [['ai-chot-don', 'Kịch bản chốt đơn', 'route', 'aicrm.view', 'A16', 'Bot nói gì ở từng bước'], ['ai-binh-luan', 'Chăm khách từ bình luận', 'heart-handshake', 'aicrm.view', 'A17', 'Hỏi giá dưới bài đăng'], ['ai-zalo', 'Follow-up Zalo', 'messages-square', 'aicrm.view', 'A18', 'Nhắc khách đúng lúc'], ['ai-email', 'Email marketing', 'mail', 'aicrm.view', 'A19', 'Chiến dịch, chuỗi email']]],
  ['AI Quảng cáo', [['ai-ads', 'AI Agent Ads', 'megaphone', 'aiads.view', 'A20', 'Luật tự tắt, tự đổi ngân sách'], ['ai-ads-nhanh', 'Tạo chiến dịch nhanh', 'rocket', 'aiads.view', 'A21', 'Chọn khóa, ra quảng cáo'], ['ai-ads-so', 'Thống kê quảng cáo', 'chart-line', 'aiads.view', 'A22', 'Chi tiêu, khách, ROAS thật']]]];
const chen = (nhom, sau, m) => { const g = MAN.find(x => x[0] === nhom); if (!g || g[1].some(x => x[0] === m[0])) return; const i = g[1].findIndex(x => x[0] === sau); g[1].splice(i < 0 ? g[1].length : i + 1, 0, m); };
chen('Tổng quan', 'bang-dieu-khien', ['ai-trung-tam', 'Trung tâm AI Agent', 'bot', 'ai.view', 'A01', 'Đội agent, việc đang chạy']);
chen('Tổng quan', 'bao-cao', ['ai-do-luong', 'Đo lường marketing', 'chart-line', 'ai.view,aiads.view', 'A23', 'Từ quảng cáo tới học viên']);
chen('Bán hàng', 'lien-he', ['ai-chat', 'Hộp thư khách hàng', 'message-circle', 'aicrm.view', 'A15', 'Chat Facebook, Zalo, TikTok']);
chen('Trang web', 'bai-viet', ['ai-seo', 'SEO Agent', 'search-check', 'aicontent.view', 'A13', 'Từ khóa, bài chuẩn SEO']);
if (!MAN.some(g => g[0] === NHOM[0][0])) { const i = MAN.findIndex(g => g[0] === 'Hệ thống'); MAN.splice(i < 0 ? MAN.length : i, 0, ...NHOM); }
chen('Hệ thống', 'cai-dat', ['ai-cai-dat', 'Cài đặt AI', 'sliders-horizontal', 'aisys.view', 'A30', 'Model AI, dừng khẩn cấp']);
chen('Hệ thống', 'ai-cai-dat', ['ai-tich-hop', 'Trung tâm tích hợp', 'link', 'aisys.view', 'A26', 'Meta, TikTok, Zalo, Pancake']);
chen('Hệ thống', 'ai-tich-hop', ['ai-mcp', 'Cổng AI (MCP)', 'monitor-cog', 'aisys.view', 'A27', 'Khóa cho Claude Desktop']);
chen('Hệ thống', 'ai-mcp', ['ai-jev', 'Jev System One', 'sparkles', 'aisys.view', 'A28', 'Lớp phán đoán nhanh']);
chen('Hệ thống', 'nhat-ky', ['ai-nhat-ky', 'Lịch sử hoạt động AI', 'file-clock', 'ai.view', 'A29', 'Agent đã làm gì, lúc nào']);
ALL.length = 0; MAN.forEach(g => ALL.push(...g[1]));

/* ── Dữ liệu dùng chung với quản trị Giang GoGi ── */
const khoaBan = () => S().khoa.filter(k => ['ban', 'rieng', 'hen'].includes(k.tt) && HT.giaBan(k) > 0);
const tenK = id => { const k = HT.tim('khoa', id); return k ? k.ten : ''; };
const tenWeb = () => (S().cd && S().cd.web && S().cd.web.ten) || 'Giang GoGi';
const daTra = () => S().don.filter(d => d.tt === 'tra');
const lucTra = d => d.tra || d.tao;
const hvs = () => QT.hvs();
const dauNgay = t => { const d = new Date((t || gio()) + 7 * H); d.setUTCHours(0, 0, 0, 0); return d.getTime() - 7 * H; };
const dauNam = () => { const d = new Date(gio() + 7 * H); return Date.UTC(d.getUTCFullYear(), 0, 1) - 7 * H; };
const KENH_DON = { meta: 'facebook', tiktok: 'tiktok', google: 'google' };
const timNguoi = sdt => sdt ? S().nguoi.find(u => u.sdt === sdt) : null;
const timLh = sdt => sdt ? S().lh.find(l => l.sdt === sdt) : null;

/* ── Kho AI ── */
const KA = 'ag_kho', BAN = 6;
let A = null;
/* Trình duyệt chặn lưu (khung xem thử, chế độ riêng tư) thì giữ tạm trong bộ nhớ, giống kho của quản trị */
const LS = (() => { try { const s = window.localStorage; s.setItem('_agthu', '1'); s.removeItem('_agthu'); return s; } catch (_) { const m = {}; return { getItem: k => k in m ? m[k] : null, setItem: (k, v) => { m[k] = String(v); }, tam: true }; } })();
const docA = () => { try { const d = JSON.parse(LS.getItem(KA) || 'null'); return d && d.v === BAN ? d : null; } catch (_) { return null; } };
const luu = () => { if (HT.XEM) return; try { LS.setItem(KA, JSON.stringify(A)); } catch (e) { A.nk = A.nk.slice(0, 80); try { LS.setItem(KA, JSON.stringify(A)); } catch (e2) { if (/quota/i.test(e2.name + e2.message)) toast('Máy hết chỗ lưu dữ liệu AI. Xóa bớt ở Cài đặt AI.', 'er'); } } };
const mid = p => p + (A.so++).toString(36);
const AGM = Object.fromEntries(G.agent.map(a => [a.k, a]));
const tenAg = k => (AGM[k] || { ten: k }).ten;
const nhomCuaAg = k => G.nhom.find(n => n.agent.includes(k));
const cfg = k => Object.assign({ bat: true, tu: (AGM[k] || {}).tu || 'L1' }, A.cfg[k]);
const TU = { L0: 'Chỉ đề xuất', L1: 'Làm nháp, chờ duyệt', L2: 'Tự làm trong giới hạn', L3: 'Tự làm hết' };
const TU_K = { L0: 'g', L1: 'in', L2: 'wa', L3: 'er' };
const KILL = { ads: ['Quảng cáo', 'Không bật, tắt, đổi ngân sách quảng cáo', ['ads']], dang: ['Đăng bài', 'Không đăng lên kênh nào', ['publishing', 'creative', 'video_editor']], chat: ['Trả lời khách', 'Bot ngừng trả lời chat, bình luận, Zalo', ['chat', 'follow_up']], mail: ['Gửi email', 'Không gửi email nào', []] };
const biDung = k => { const c = A.cai.kill; if (c.tat) return 'tat'; return Object.keys(KILL).find(x => c[x] && KILL[x][2].includes(k)) || (!cfg(k).bat ? 'tatag' : '') || (A.cfg['nhom:' + ((nhomCuaAg(k) || {}).k)] === false ? 'tatnhom' : ''); };
const ghi = (ai, viec, dt) => { A.nk.unshift({ t: gio(), ai: ai || (HT.toi() ? HT.toi().ten : 'Hệ thống'), viec, dt: dt || '' }); if (A.nk.length > 400) A.nk.length = 400; };

/* Chữ mẫu: không có dấu gạch dài, không có câu hứa hẹn bị cấm (theo DNA) */
const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đỗ', 'Bùi', 'Đặng', 'Ngô', 'Dương', 'Lý', 'Mai', 'Trịnh'];
const TEN = ['Minh Anh', 'Thu Hà', 'Quốc Bảo', 'Ngọc Lan', 'Đức Thắng', 'Hải Yến', 'Văn Tùng', 'Thanh Hương', 'Gia Huy', 'Mai Phương', 'Tuấn Kiệt', 'Bích Ngọc', 'Hoàng Long', 'Khánh Linh', 'Phương Thảo', 'Đình Phúc', 'Thu Trang', 'Quang Vinh'];
const CHU_DE = ['3 việc nên giao cho AI trước tiên', 'Mất 2 giờ mỗi tối để trả lời tin nhắn khách', 'Học viên làm trợ lý soạn báo giá trong 1 buổi', 'Vì sao nhân viên dùng AI một tuần rồi bỏ', 'Dựng phễu khách bằng AI trong 7 ngày', 'Câu lệnh viết bài bán hàng không bị giọng máy', 'Từ 0 tới video ngắn đầu tiên bằng AI', 'Giao việc cho AI như giao cho người mới', 'Agent trả lời khách cả đêm: nên và không nên', 'Một tuần nội dung trong hai giờ', 'Tính tiền cho đúng khi dùng AI', 'Kho tri thức một buổi cho đội bán hàng', 'Lịch khai giảng và ưu đãi giữ chỗ tháng này', 'Không biết kỹ thuật có học được không', 'Hậu trường buổi chữa bài của học viên', 'Tự làm và có hệ thống: khác nhau ở đâu', 'Chủ shop online dùng AI chăm khách cũ', 'Đo xem AI tiết kiệm bao nhiêu giờ mỗi tuần'];
const TRU = ['Nỗi đau chủ doanh nghiệp', 'Hướng dẫn làm được ngay', 'Câu chuyện học viên', 'Ưu đãi và lịch lớp'];
const BUOC = ['Chọn một việc lặp lại mỗi ngày, mất ít nhất 30 phút.', 'Viết ra cách bạn đang làm, từng bước, như dặn người mới vào.', 'Giao cho AI làm bản nháp, bạn chỉ sửa và duyệt.', 'Đo thời gian trước và sau trong 1 tuần.', 'Gom các câu hỏi khách hay hỏi vào một tệp cho AI đọc.', 'Đặt một người duyệt cuối trước khi gửi ra ngoài.', 'Bắt đầu nhỏ: một phòng, một việc, một tuần.'];
const vietBai = (r, chu, kid, kenh) => { const k = HT.tim('khoa', kid), b = [...BUOC].sort(() => r() - .5).slice(0, 3), cta = G.dna.cta || 'Để lại bình luận để nhận tài liệu.';
  return `${chu}.\n\n${b.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\n${k ? `Khóa ${k.ten} đi từng bước này trên việc thật của bạn${HT.giaBan(k) ? `, học phí ${tien(HT.giaBan(k))}` : ''}.` : ''}\n${kenh === 'tiktok' ? 'Lưu video lại để làm theo.' : cta}`.trim(); };

/* ── Gieo dữ liệu AI mẫu: tên agent, skill, luật lấy từ Agentic; khóa, giá, khách lấy từ quản trị ── */
const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gieoA = () => {
  const r = rng(2027), chon = a => a[Math.floor(r() * a.length)], n0 = gio(), kb = khoaBan().length ? khoaBan() : [{ id: '', ten: 'Khóa học', gia: 0, mo: '' }], ten = () => chon(HO) + ' ' + chon(TEN), sdt = () => '0100999' + String(100 + Math.floor(r() * 899));
  const a = { v: BAN, tao: n0, so: 100, cfg: {}, viec: [], duyet: [], nd: [], video: [], hoi: [], bl: [], ads: [], luat: [], hd: [], nk: [], hoc: [], mcp: [], chon: {},
    cai: { kill: { tat: false, ads: false, dang: false, chat: false, mail: false }, ai: { nha: G.ai.nha || 'claude_cli', model: Object.assign({}, G.ai.model), suy: G.ai.suy || 'medium' }, lai: Object.assign({ bat: false, nhip: 3, dangNgay: [{ platform: 'facebook', postsPerDay: 1 }], video: 'suggest', kiemDuyet: true, toiDaMucTieu: 3, telegram: true }, G.laiTuDong), mucTieu: G.mucTieuNam || 12e9, cpaMuc: 90000, tuTraBl: true, trinhDuyet: 'chrome-flow', chay: true } };
  const id = p => p + (a.so++).toString(36), t = (ngay, gioL) => n0 - ngay * N - (gioL || 0) * H;
  /* nội dung */
  const ttds = [...Array(6).fill('y'), ...Array(5).fill('nhap'), ...Array(5).fill('cho'), ...Array(4).fill('duyet'), ...Array(8).fill('dang')], kenhs = ['facebook', 'facebook', 'instagram', 'tiktok', 'website', 'facebook', 'tiktok', 'zalo'];
  ttds.forEach((tt, i) => { const kenh = kenhs[i % kenhs.length], k = kb[i % kb.length], chu = CHU_DE[i % CHU_DE.length], loai = kenh === 'tiktok' ? 'video' : kenh === 'website' ? 'seo' : i % 5 === 0 ? 'video' : 'bai', tao = t(2 + (i % 9), i % 7);
    const d = { id: id('nd'), ten: chu, loai, kenh, tru: TRU[i % 4], khoa: k.id, tt, tao, agent: loai === 'video' ? 'video_script' : loai === 'seo' ? 'seo_web' : 'content', nd: tt === 'y' ? '' : vietBai(r, chu, k.id, kenh), diem: tt === 'y' ? 0 : 66 + Math.floor(r() * 28), lich: 0 };
    if (tt === 'duyet') d.lich = dauNgay(n0) + (1 + (i % 6)) * N + (i % 2 ? 19 : 11) * H;
    if (tt === 'dang') { d.lich = t(1 + (i % 10), -8); d.xem = 900 + Math.floor(r() * 24000); d.tuong = Math.floor(d.xem * (0.02 + r() * 0.06)); d.bam = Math.floor(d.xem * (0.004 + r() * 0.02)); d.khach = Math.floor(d.bam * (0.08 + r() * 0.2)); d.quet = 60 + Math.floor(r() * 35); }
    a.nd.push(d);
    if (tt === 'cho') a.duyet.push({ id: id('dv'), loai: loai === 'video' ? 'video' : loai === 'seo' ? 'seo' : 'bai', ref: d.id, ten: (loai === 'video' ? 'Kịch bản video: ' : loai === 'seo' ? 'Bài SEO: ' : 'Bài ' + kenh + ': ') + chu, agent: d.agent, tao: d.tao + 2 * H, tt: 'cho', diem: d.diem }); });
  /* quảng cáo */
  const nen = ['meta', 'meta', 'tiktok', 'google', 'meta', 'tiktok'], muc = { meta: 'Tin nhắn', tiktok: 'Khách để lại số', google: 'Tìm kiếm' };
  /* Ngân sách mẫu tính theo tiền thật: mỗi nền tảng chi khoảng 20 đến 40% số tiền đơn đã trả có nguồn từ kênh đó trong 30 ngày, khóa chạy là khóa bán chạy ở kênh đó */
  const dt30 = daTra().filter(d => lucTra(d) > n0 - 30 * N), theoNen = {}; Object.entries(KENH_DON).forEach(([p, kn]) => { const m = {}; let tong = 0; dt30.filter(d => d.nguon === kn).forEach(d => { tong += d.tong; d.mon.forEach(x => { if (x.loai === 'khoa') m[x.id] = (m[x.id] || 0) + x.gia; }); }); theoNen[p] = { tong, khoa: Object.keys(m).sort((x, y) => m[y] - m[x]).map(id => HT.tim('khoa', id)).filter(Boolean) }; });
  const demNen = {}; nen.forEach(p => { demNen[p] = (demNen[p] || 0) + 1; });
  nen.forEach((p, i) => { const tn = theoNen[p], thu = nen.slice(0, i).filter(x => x === p).length, k = tn.khoa[thu % Math.max(1, tn.khoa.length)] || kb[(i * 3) % kb.length], chi30 = tn.tong ? tn.tong * (0.2 + r() * 0.2) / demNen[p] : 2400000 / demNen[p], ngan = Math.max(30000, Math.round(chi30 / 30 / 5000) * 5000), ngay30 = Array.from({ length: 30 }, () => Math.round(ngan * (0.55 + r() * 0.5) / 1000) * 1000), chi = ngay30.reduce((x, y) => x + y, 0), cpl = (p === 'google' ? 90000 : 45000) * (0.6 + r() * 0.9), kq = Math.max(1, Math.round(chi / cpl)), hien = Math.round(chi / (p === 'google' ? 9000 : 45) * 1000 / 1000), bam = Math.round(hien * (p === 'google' ? 0.06 : 0.012 + r() * 0.012));
    a.ads.push({ id: id('ad'), ten: `${{ meta: 'FB', tiktok: 'TT', google: 'GG' }[p]} · ${k.ten} · ${muc[p]}`, nen: p, khoa: k.id, ngan, tran: ngan * 3, tt: i === 5 ? 'dung' : 'chay', ngay30, chi, hien, bam, kq, chiNay: i === 4 ? Math.max(1650000, ngan * 2) : Math.round(ngan * (0.3 + r() * 0.5) / 1000) * 1000, kqNay: i === 4 ? 0 : Math.floor(r() * 6), tao: t(30 + i * 3), muc: muc[p] }); });
  a.luat = G.luat.map((l, i) => ({ id: id('lu'), ...l, che: l.tt === 'paused' ? 'thu' : l.che === 'live' ? 'that' : 'thu', chay: [{ t: t(1, 3), kq: 'Chạy thử: khớp 0/7 quảng cáo', that: false }] }));
  a.duyet.push({ id: id('dv'), loai: 'ads', ref: a.ads[1].id, ten: `Tăng 20% ngân sách: ${a.ads[1].ten}`, agent: 'ads', tao: t(0, 3), tt: 'cho', diem: 81, pct: 20, ly: 'CPA 3 ngày thấp hơn mục tiêu 18%, chưa chạm trần.' });
  a.duyet.push({ id: id('dv'), loai: 'ads', ref: a.ads[4].id, ten: `Tắt quảng cáo lỗ: ${a.ads[4].ten}`, agent: 'ads', tao: t(0, 1), tt: 'cho', diem: 88, tat: 1, ly: 'Chi hôm nay 1.650.000đ, chưa có khách nào.' });
  /* chat */
  const MAU = [['Học phí khóa {k} bao nhiêu vậy ạ?', 'nong'], ['Khóa {k} học online hay có lớp trực tiếp không?', 'am'], ['Mình bán đồ ăn online thì nên học khóa nào trước?', 'am'], ['Có lớp buổi tối không em?', 'am'], ['Công ty mình 15 người, bên bạn có đào tạo riêng không?', 'nong'], ['Mình chuyển khoản rồi mà chưa thấy mở khóa', 'nong'], ['Cho mình xin lịch khai giảng tháng này', 'am'], ['Không biết gì về kỹ thuật thì học nổi không?', 'lanh'], ['Học xong có được xem lại video không?', 'lanh'], ['Mình muốn đăng ký khóa {k}, chuyển khoản thế nào?', 'nong'], ['Có mã giảm giá không ad?', 'am'], ['Khóa {k} khác khóa AI Expert chỗ nào?', 'am']];
  const kenhC = ['facebook', 'zalo', 'facebook', 'instagram', 'web', 'facebook', 'zalo', 'tiktok', 'facebook', 'zalo', 'instagram', 'facebook'];
  MAU.forEach(([m, nh], i) => { const k = kb[(i * 5) % kb.length], kh = m.replace('{k}', k.ten), lt = t(0, i * 1.7 + 0.3), tin = [{ ai: 'k', nd: kh, t: lt }];
    let tt = 'bot', can = false; const so9 = i % 3 === 0 ? sdt() : '';
    if (/chuyển khoản rồi/.test(kh)) { tin.push({ ai: 'b', nd: 'Dạ em đã chuyển cho bạn phụ trách đơn hàng kiểm tra ngay, anh/chị chờ em vài phút nhé.', t: lt + 6e4 }); tt = 'nv'; can = true; }
    else if (/15 người|đào tạo riêng/.test(kh)) { tin.push({ ai: 'b', nd: 'Dạ bên em có đào tạo theo phòng ban cho doanh nghiệp. Anh/chị cho em xin số điện thoại để chuyên viên gọi tư vấn lộ trình và báo giá ạ.', t: lt + 6e4 }); tin.push({ ai: 'k', nd: 'Số mình ' + (so9 || sdt()), t: lt + 30e4 }); tt = 'nv'; can = true; }
    else if (i < 9) { tin.push({ ai: 'b', nd: traLoi(kh, k.id), t: lt + 6e4 }); }
    a.hoi.push({ id: id('ch'), kenh: kenhC[i], ten: ten(), sdt: so9 || ((tin[2] || {}).nd || '').replace(/\D/g, '').slice(-10), khoa: k.id, nhiet: nh, tt: i >= 9 ? 'moi' : tt, can, chua: i < 5, tin, lh: '', don: '' }); });
  /* bình luận dưới bài */
  const BL = [['Giá bao nhiêu ad?', 'gia'], ['Ib giá giúp mình nhé', 'gia'], ['Quan tâm', 'quan-tam'], ['AI', 'quan-tam'], ['Học phí sao ạ, có trả góp không', 'gia'], ['Không biết code học được không?', 'hoi'], ['Có học lại được không?', 'hoi'], ['Bài hay quá, cảm ơn', 'khen'], ['Hữu ích ghê, lưu lại', 'khen'], ['Kiếm 5 triệu mỗi ngày tại nhà, ib mình', 'spam'], ['Học xong vẫn không áp dụng được thì sao', 'che'], ['Mình muốn học, lớp gần nhất khi nào?', 'gia'], ['Cho mình xin tài liệu', 'quan-tam'], ['Chấm', 'quan-tam']];
  const daDang = a.nd.filter(x => x.tt === 'dang');
  BL.forEach(([m, l], i) => { const b = daDang[i % daDang.length]; a.bl.push({ id: id('bl'), kenh: b.kenh === 'website' ? 'facebook' : b.kenh, bai: b.id, ten: ten(), nd: m, loai: l, nong: { gia: 90, 'quan-tam': 70, hoi: 55, khen: 20, spam: 0, che: 40 }[l] - Math.floor(r() * 10), tt: i % 4 === 3 && l !== 'spam' ? 'tra' : 'cho', tra: '', t: t(0, i * 2.2 + 0.5) }); });
  /* tác vụ */
  const VIEC = { assistant: ['Tổng hợp báo cáo sáng cho Sếp', 'Giao 3 bài Facebook tuần này cho Content Agent'], dna_intake: ['Cập nhật DNA từ trang khóa {k}'], brief: ['Viết brief chiến dịch {k}'], market_research: ['Nghiên cứu khách quan tâm {k}', 'Quét 20 bài đối thủ nhóm AI cho doanh nghiệp'], strategy: ['Lên kế hoạch nội dung 2 tuần cho {k}'], content: ['Viết bài Facebook: {c}', 'Viết caption Instagram: {c}'], video_script: ['Kịch bản video 45 giây: {c}'], seo_web: ['Bài SEO: {c}'], creative: ['Dựng video Flow: {c}'], video_editor: ['Thêm phụ đề và nhạc cho video {c}'], publishing: ['Đăng bài lên Fanpage lúc 19:00'], post_scanner: ['Quét và chấm 24 bài đăng 7 ngày qua'], ads: ['Đọc chỉ số quảng cáo 3 ngày', 'Đề xuất ngân sách cho {k}'], analytics: ['Báo cáo tuần: kênh nào ra đơn'], chat: ['Trả lời 37 tin nhắn Fanpage'], follow_up: ['Nhắc 12 khách chưa chuyển khoản qua Zalo'], feedback: ['Học từ 4 bài Sếp từ chối'], review: ['Chấm điểm 6 bài trước khi đăng'] };
  let j = 0; Object.entries(VIEC).forEach(([ag, ds]) => ds.forEach(m => { for (let x = 0; x < (['content', 'chat', 'review', 'ads'].includes(ag) ? 3 : 2); x++) { j++; const k = kb[j % kb.length], tao = t(j % 7, (j * 1.3) % 20), tt = j % 17 === 0 ? 'loi' : 'xong'; a.viec.push({ id: id('vc'), agent: ag, ten: m.replace('{k}', k.ten).replace('{c}', CHU_DE[j % CHU_DE.length]), khoa: k.id, tt, tien: tt === 'xong' ? 100 : 40, tao, bd: tao + 6e4, xong: tt === 'xong' ? tao + (4 + j % 30) * 6e4 : 0, token: 8000 + Math.floor(r() * 90000), kq: tt === 'loi' ? 'Hết thời gian chờ Chrome Flow. Bấm chạy lại.' : 'Xong, kết quả nằm ở màn tương ứng.' }); } }));
  [['content', 'Viết bài Facebook: ' + CHU_DE[3], 'chay', 64], ['video_script', 'Kịch bản video 45 giây: ' + CHU_DE[6], 'chay', 31], ['ads', 'Đọc chỉ số quảng cáo hôm nay', 'chay', 12], ['seo_web', 'Bài SEO: ' + CHU_DE[10], 'xep', 0], ['creative', 'Dựng video Flow: ' + CHU_DE[0], 'xep', 0], ['follow_up', 'Nhắc khách đơn chưa chuyển khoản', 'xep', 0]].forEach(([ag, m, tt, p], x) => a.viec.push({ id: id('vc'), agent: ag, ten: m, khoa: kb[x % kb.length].id, tt, tien: p, tao: t(0, 0.5 + x * 0.2), bd: tt === 'chay' ? t(0, 0.3) : 0, xong: 0, token: 0, kq: '' }));
  a.viec.sort((x, y) => y.tao - x.tao);
  /* video */
  [['flow', CHU_DE[0], 'xong', 6], ['flow', CHU_DE[6], 'chay', 5], ['edit', CHU_DE[3], 'xong', 0], ['flow', CHU_DE[9], 'xep', 4], ['edit', CHU_DE[6], 'xep', 0], ['flow', CHU_DE[2], 'loi', 6], ['flow', CHU_DE[14], 'xong', 3]].forEach(([kieu, chu, tt, canh], i) => a.video.push({ id: id('vd'), kieu, ten: chu, canh, tl: kieu === 'edit' ? '9:16' : ['9:16', '9:16', '16:9'][i % 3], giong: G.dna.giongNoi || 'Nam miền Bắc, trầm ấm', tt, tien: tt === 'xong' ? 100 : tt === 'chay' ? 46 : tt === 'loi' ? 70 : 0, giay: kieu === 'edit' ? 52 : canh * 8, tao: t(i % 5, i), loi: tt === 'loi' ? 'Cảnh 5 lệch mặt người dẫn, khung hình bị chặn. Sửa câu lệnh cảnh 5 rồi chạy lại.' : '', skill: kieu === 'edit' ? ((G.skill.find(s => /edit/i.test(s.nhom)) || {}).k || '') : '' }));
  /* hội đồng */
  a.hd.push(hopMoi(a, 'Có nên tăng ngân sách quảng cáo cho ' + kb[0].ten + ' tuần sau?', kb[0].id, ['strategy', 'ads', 'analytics', 'content', 'review'], t(1, 4)));
  /* bài học từ lần Sếp từ chối */
  a.hoc = [{ t: t(3), tu: 'content', ly: 'Có cụm "cam kết kết quả", thêm vào danh sách tránh của Content Agent.' }, { t: t(5), tu: 'video_script', ly: 'Hook dài quá 3 giây, rút còn một câu.' }, { t: t(8), tu: 'ads', ly: 'Không tăng ngân sách vào cuối tuần khi chưa đủ 3 ngày số liệu.' }];
  a.mcp = [{ id: id('mk'), ten: 'Claude Desktop của Sếp', quyen: ['meta:read', 'meta:insights', 'pancake:read'], tao: t(12), goi: 214, cuoi: t(0, 5), dau: 'gg_mcp_7Q2k' }];
  a.jev = Object.fromEntries(G.jev.map((x, i) => [x.k, 40 + ((i * 37) % 160)])); a.jevKq = { chuyen: 6, chan: 3, nong: 11, loai: 2 };
  a.nk = a.viec.filter(v => v.tt !== 'xep').slice(0, 40).map(v => ({ t: v.xong || v.bd || v.tao, ai: tenAg(v.agent), viec: (v.tt === 'loi' ? 'Lỗi: ' : v.tt === 'chay' ? 'Bắt đầu: ' : 'Xong: ') + v.ten, dt: 'Tác vụ' }));
  return a; };

/* Trả lời của Chat Agent: lấy giá, mô tả, lịch lớp, mã giảm giá, hỏi đáp thẳng từ quản trị */
const traLoi = (cau, kid) => { const s = HT.khongDau(cau), k = HT.tim('khoa', kid) || khoaBan()[0], lop = k && S().lop.filter(l => l.khoa === k.id && l.bd > gio() && l.tt !== 'huy').sort((x, y) => x.bd - y.bd)[0], ma = S().ma.find(m => m.bat && (!m.het || m.het > gio()));
  const hoi = (S().hoi || []).map(h => [h, HT.tichTim(h.h).filter(w => w.length > 2 && s.includes(w)).length]).sort((x, y) => y[1] - x[1])[0];
  if (/hoc phi|gia|bao nhieu/.test(s) && k) return `Dạ khóa ${k.ten} học phí ${HT.giaBan(k) ? tien(HT.giaBan(k)) : 'đang cập nhật'}. ${k.mo || ''}${ma ? ` Hiện có mã ${ma.ma} giảm ${ma.kieu === 'pt' ? ma.gt + '%' : tien(ma.gt)}.` : ''} Anh/chị cho em xin số điện thoại để em gửi lịch lớp gần nhất nhé.`;
  if (/lich|khai giang|buoi toi|lop/.test(s)) return lop ? `Dạ lớp ${lop.ten} gần nhất bắt đầu ${HT.hienNgay(lop.bd)} lúc ${lop.gio || '19:30'}, học ${lop.noi || 'trực tuyến'}. Anh/chị muốn em giữ chỗ không ạ?` : `Dạ khóa ${k ? k.ten : ''} học trực tuyến, vào học ngay sau khi thanh toán, xem lại không giới hạn. Anh/chị muốn em gửi link học thử không ạ?`;
  if (/ma giam|giam gia|uu dai/.test(s)) return ma ? `Dạ anh/chị nhập mã ${ma.ma} lúc thanh toán để được giảm ${ma.kieu === 'pt' ? ma.gt + '%' : tien(ma.gt)} ạ.` : 'Dạ hiện chưa có mã giảm giá, em báo anh/chị ngay khi có nhé.';
  if (/chuyen khoan|dang ky/.test(s) && k) return `Dạ anh/chị bấm Đăng ký ở trang khóa ${k.ten}, quét mã QR để chuyển khoản. Tiền về là khóa tự mở trong 5 phút ạ.`;
  if (hoi && hoi[1] >= 2) return 'Dạ ' + hoi[0].d.charAt(0).toLowerCase() + hoi[0].d.slice(1);
  return `Dạ ${k ? `khóa ${k.ten} hợp với anh/chị nếu muốn ${String(k.mo || 'dùng AI vào việc thật').charAt(0).toLowerCase() + String(k.mo || 'dùng AI vào việc thật').slice(1)}` : 'em ghi nhận câu hỏi'}. Anh/chị đang làm ngành gì để em gợi ý đúng khóa ạ?`; };

/* Soát của Jev: câu bị cấm theo DNA, ký tự cấm, độ dài */
const jevSoat = (t, loai) => { const s = String(t || ''), kd = HT.khongDau(s), ra = [];
  (G.dna.cam || []).forEach(c => { if (kd.includes(HT.khongDau(c))) ra.push(['er', `Có cụm bị cấm theo DNA: "${c}"`]); });
  if (s.includes('—')) ra.push(['er', 'Có dấu gạch dài, DNA không cho dùng']);
  if (/(\d{2,3}(\.\d{3}){1,2}|\d+ ?(tr|triệu|k)\b)/i.test(s) && /thu nhập|kiếm|lãi/i.test(s)) ra.push(['er', 'Có hứa hẹn về tiền, cần người duyệt']);
  if (loai === 'tin' && s.length > 600) ra.push(['wa', 'Tin nhắn dài, khách dễ bỏ qua']);
  if (loai !== 'tin' && s && s.split('\n')[0].length > 90) ra.push(['wa', 'Câu mở đầu dài hơn 90 ký tự']);
  if (!ra.length) ra.push(['ok', 'Không có câu bị cấm, đúng giọng thương hiệu']);
  return ra; };
const phanLoai = t => { const s = HT.khongDau(t); return /kiem \d|tai nha|ib minh|kiem tien/.test(s) ? 'spam' : /gia|hoc phi|bao nhieu|tra gop|lop gan|dang ky/.test(s) ? 'gia' : /khong ap dung|te|chan|lua/.test(s) ? 'che' : /\?|duoc khong|co .* khong/.test(s) ? 'hoi' : /hay|huu ich|cam on|tuyet/.test(s) ? 'khen' : 'quan-tam'; };

/* Họp hội đồng: mỗi agent nói theo vai, số liệu lấy từ quản trị và kho AI */
const hopMoi = (a, chu, kid, ds, luc) => { const k = HT.tim('khoa', kid), tk = k ? k.ten : 'sản phẩm chính', kh = (G.dna.khach || [])[0] || { ten: 'chủ doanh nghiệp', dau: ['thiếu thời gian'] }, ads = a.ads.filter(x => !kid || x.khoa === kid), chi = ads.reduce((s, x) => s + x.chi, 0), kq = ads.reduce((s, x) => s + x.kq, 0), dt = daTra().filter(d => lucTra(d) > gio() - 30 * N && (!kid || d.mon.some(m => m.id === kid))), thu = dt.reduce((s, d) => s + d.tong, 0), hoi = a.hoi.filter(h => !kid || h.khoa === kid).length;
  const NOI = { strategy: `Khách chính theo DNA là ${kh.ten}. Nỗi đau rõ nhất: "${kh.dau[0]}". Em đề xuất 2 tuần nội dung đánh thẳng vào nỗi đau này rồi mới đẩy quảng cáo cho ${tk}.`,
    ads: chi ? `30 ngày qua ${ads.length} chiến dịch cho ${tk} chi ${tien(chi)}, được ${so(kq)} khách để lại tin, mỗi khách ${tien(Math.round(chi / Math.max(1, kq)))}. Em đề xuất tăng 20% nhóm đang có giá khách thấp, giữ trần ${tien(ads.reduce((s, x) => s + x.tran, 0))} mỗi ngày.` : `${tk} chưa chạy quảng cáo. Em đề xuất chạy thử 300.000đ mỗi ngày trong 5 ngày để có số.`,
    analytics: `Theo Đơn hàng, 30 ngày qua ${tk} có ${dt.length} đơn đã thanh toán, thực thu ${tien(thu)}.${chi ? ` Tính trên tiền quảng cáo thì mỗi đồng chi về ${(thu / chi).toFixed(1).replace('.', ',')} đồng.` : ''}`,
    content: `Em có sẵn ${a.nd.filter(x => x.khoa === kid && ['nhap', 'cho', 'duyet'].includes(x.tt)).length} bài chưa đăng cho ${tk}. Làm thêm 3 bài và 2 video ngắn theo giọng ${(G.dna.giong || []).slice(0, 3).join(', ').toLowerCase() || 'thực chiến'}.`,
    chat: `${hoi} khách đã hỏi về ${tk} trong hộp thư. Hỏi nhiều nhất là học phí và lịch lớp, nên đặt giá và lịch ngay câu đầu bài quảng cáo.`,
    follow_up: `Có ${S().don.filter(d => d.tt === 'cho').length} đơn chờ chuyển khoản. Em nhắc qua Zalo trước khi tăng quảng cáo, đơn này ra tiền nhanh nhất.`,
    market_research: `Đối thủ cùng nhóm đang chạy góc "làm ít, có hệ thống". Mình khác ở chỗ học trên việc thật, nên giữ góc đó.`,
    seo_web: `Từ khóa liên quan ${tk} đang ở trang 2 Google. Một bài hướng dẫn dài kéo lên trang 1 trong khoảng 4 tuần, không tốn tiền quảng cáo.`,
    video_script: `Video 30 đến 45 giây, câu đầu là nỗi đau, giữa là 3 bước, cuối là lời mời. Em viết được 3 kịch bản trong hôm nay.`,
    review: '' };
  const noi = ds.filter(x => x !== 'review').map(x => ({ ai: x, nd: NOI[x] || 'Em đồng ý với hướng trên và làm phần việc của mình.' }));
  noi.push({ ai: 'review', nd: `Kết luận: ${chi && thu / chi > 1.5 ? 'được tăng ngân sách 20%, giữ trần, xem lại sau 3 ngày' : 'chưa tăng ngân sách, làm nội dung và nhắc đơn chờ trước'}. Việc nào đụng tới tiền thì chờ Sếp duyệt.`, kl: 1 });
  return { id: (a.so++).toString(36), chu, khoa: kid, ds, tao: luc || gio(), noi, xong: false }; };

window.AG = { G, get A() { return A; }, set A(x) { A = x; }, luu, mid, ghi, gieoA, docA, cfg, biDung, tenAg, AGM, nhomCuaAg, TU, TU_K, KILL, khoaBan, tenK, tenWeb, daTra, lucTra, hvs, dauNgay, dauNam, KENH_DON, timNguoi, timLh, traLoi, jevSoat, phanLoai, hopMoi, vietBai, rng, CHU_DE, TRU, N, H, S, q, gio };
A = docA() || gieoA(); luu();
addEventListener('storage', e => { if (e.key === KA) { const d = docA(); if (d) { A = d; if (/^ai-/.test(duong())) ve(true); } } });
})();
