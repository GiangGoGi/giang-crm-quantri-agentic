// Thử file Giang CRM Quản Trị Agentic: Chrome thật, tắt mạng, mở file ở thư mục trống như người nhận bấm đúp.
// node nguon/thu.mjs [rộng cao] [--anh]      (chạy sau: python -X utf8 nguon/dong-goi.py)   --anh: chụp ảnh cho README vào anh/
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const GOC = process.env.GGSITE || path.resolve('../giang-gogi-site'); const { moChrome } = await import(pathToFileURL(path.join(GOC, 'nguon/thu/cdp.mjs')).href);
const so = process.argv.slice(2).filter(x => !x.startsWith('--')), ANH = process.argv.includes('--anh'), [w = '1440', h = '900'] = so;
const D = fs.mkdtempSync(path.join(os.tmpdir(), 'ggag-')), F = path.join(D, 'Giang-CRM-Quan-Tri-Agentic.html'); fs.copyFileSync('Giang-CRM-Quan-Tri-Agentic.html', F); fs.mkdirSync('anh', { recursive: true });
const url = 'file:///' + F.replace(/\\/g, '/'), b = await moChrome(+w, +h, true); let dat = 0, hong = 0; const thu = (t, ok, x) => { ok ? dat++ : hong++; console.log(ok ? 'ĐẠT  ' : 'HỎNG ', t, ok ? '' : JSON.stringify(x).slice(0, 2500)); };
const chup = async (ten, r, cuon = 0) => { if (!ANH) return; await b.js(`location.hash=${JSON.stringify(r)};await ngu(1400);scrollTo(0,${cuon});await ngu(500)`); await b.chup('anh/' + ten); };
await b.c('Network.enable'); await b.c('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: 0, uploadThroughput: 0 });
const vo = (d = 'document') => `[...${d}.images].filter(i=>i.complete&&!i.naturalWidth).length`;
await b.mo(url, 1.5); let r;
r = await b.js(`return [document.title,!!$('.vaoc'),${vo()},!!window.AG,QT.ALL.length]`); thu('Mở file: đúng tên, ra trang đăng nhập, phần AI đã nạp', /Giang CRM Quản Trị Agentic$/.test(r[0]) && r[1] && !r[2] && r[3] && r[4] === 71, r);
await b.js(`$$('button').find(x=>/Chủ sở hữu/.test(x.textContent)).click();await ngu(900)`); const n0 = b.loi.length;
r = await b.js(`const ra=[],anh=[];for(const [m] of QT.ALL){location.hash=m;await ngu(240);const t=$('#main').innerText;if(location.hash!=='#'+m||!$('#main h1')||/đang gặp lỗi|Màn này đang làm|Không có màn này|Bạn không có quyền xem/.test(t))ra.push(m);if(${vo()})anh.push(m)}return [QT.ALL.length,QT.ALL.filter(m=>/^ai-/.test(m[0])).length,ra,anh]`); thu(`Chủ sở hữu: ${r[0]} màn (${r[1]} màn AI) đều mở, không ảnh vỡ`, r[0] === 71 && r[1] === 30 && !r[2].length && !r[3].length, r);
r = await b.js(`const ra=[];for(let i=0;i<QT.MAN.length;i++){location.hash='nhom-'+i;await ngu(240);const t=$('#main').innerText;if(/đang gặp lỗi/.test(t)||t.length<60)ra.push(i)}location.hash='ban-do';await ngu(500);if(/đang gặp lỗi/.test($('#main').innerText))ra.push('ban-do');return [QT.MAN.map(g=>g[0]),ra]`); thu(`Menu hợp nhất ${r[0].length} nhóm, trang "cả nhóm" và Bản đồ kết nối đều mở`, r[0].length === 11 && !r[1].length, r);
r = await b.js(`location.hash='bang-dieu-khien';await ngu(500);return [!!$('.agdai'),!!$('#tp .agkill'),HT.viecCan().filter(x=>/^ai-/.test(x.k)).length]`); thu('Bảng điều khiển có dải AI, thanh đầu có nút dừng khẩn cấp, chuông có việc của AI', r[0] && r[1] && r[2] >= 2, r);
/* nối hai hệ thống */
r = await b.js(`location.hash='ai-chat';await ngu(500);const h=AG.A.hoi.find(x=>x.sdt&&!x.lh);UI.ACT.agChon(h.id);await ngu(300);
  $('#agMsg').value='Học xong cam kết thu nhập 50 triệu';UI.ACT.agGui(h.id);await ngu(150);const chan=$('.toast').textContent;
  UI.ACT.agGoiY(h.id);const goi=$('#agMsg').value,k=HT.tim('khoa',h.khoa);
  const l0=HT.S.lh.length;UI.ACT.agSangLh(h.id);await ngu(400);$('dialog.hop [data-luu]').click();await ngu(400);
  const d0=HT.S.don.length;UI.ACT.agTaoDon(h.id);await ngu(400);$('dialog.hop [data-luu]').click();await ngu(400);
  return [/Jev chặn/.test(chan),goi.includes(HT.hienGia(k)),HT.S.lh.length-l0,HT.S.lh[0].trang,HT.S.don.length-d0,HT.S.don[0].mon[0].id===h.khoa,HT.S.don[0].gia||HT.S.don[0].tong]`);
thu('Hộp thư: Jev chặn câu bị cấm, bot báo đúng giá bán ở Khóa học, chuyển khách sang Liên hệ tư vấn, tạo đơn thật ở Đơn hàng', r[0] && r[1] && r[2] === 1 && /AI Agentic/.test(r[3]) && r[4] === 1 && r[5], r);
r = await b.js(`const A=AG.A,s=A.nd.find(x=>x.loai==='seo'&&x.nd&&!x.bv);s.tt='duyet';const b0=HT.S.bv.length;UI.ACT.agSangBv(s.id);await ngu(300);
  const d=A.duyet.find(x=>x.tt==='cho'&&x.loai==='bai');UI.ACT.agDuyet(d.id);await ngu(200);const n=A.nd.find(x=>x.id===d.ref);
  const a=A.duyet.find(x=>x.tt==='cho'&&x.loai==='ads'&&x.pct),c=A.ads.find(x=>x.id===a.ref),g0=c.ngan;UI.ACT.agDuyet(a.id);await ngu(200);
  return [HT.S.bv.length-b0,HT.S.bv[0].tt,n.tt,n.lich>HT.gio(),c.ngan>g0,c.ngan<=c.tran]`);
thu('Bài SEO chép sang Bài viết (nháp), duyệt bài vào lịch đăng, duyệt ngân sách đổi chiến dịch mà không vượt trần', r[0] === 1 && r[1] === 'nhap' && r[2] === 'duyet' && r[3] && r[4] && r[5], r);
r = await b.js(`UI.ACT.agKillK('ads');const a=AG.A.duyet.find(x=>x.tt==='cho'&&x.loai==='ads');if(a)UI.ACT.agDuyet(a.id);await ngu(150);const t=$('.toast').textContent;UI.ACT.agKillK('ads');return [!a||a.tt==='cho',/dừng khẩn cấp/.test(t)||!a]`); thu('Dừng khẩn cấp quảng cáo chặn duyệt ngân sách', r[0] && r[1], r);
r = await b.js(`location.hash='ai-do-luong';await ngu(500);const t=$('#main').innerText,tra=HT.S.don.filter(d=>d.tt==='tra'&&d.tao>HT.gio()-30*864e5).length;return [t.includes('Đơn hàng (quản trị)'),$$('.agpheu>div').length,t.includes(String(tra))]`); thu('Đo lường: phễu lấy đơn đã thanh toán thật từ Đơn hàng', r[0] && r[1] === 6 && r[2], r);
r = await b.js(`location.hash='ai-dna';await ngu(400);return [$$('#main .agbang tbody tr').length,HT.S.khoa.filter(k=>k.tt!=='luu').length]`); thu('DNA: sản phẩm là danh sách Khóa học của quản trị', r[0] === r[1] && r[0] > 5, r);
r = await b.js(`UI.ACT.agGiao('content');await ngu(300);$('dialog.hop [name=ten]')?$('dialog.hop [name=ten]').value='Viết bài Facebook về lớp tối':$('#f-ten').value='Viết bài Facebook về lớp tối';$('dialog.hop [data-luu]').click();await ngu(300);const v=AG.A.viec[0];for(let i=0;i<180&&v.tt!=='xong';i++)await ngu(500);return [v.tt,!!AG.A.duyet.find(d=>d.ref===v.ref&&d.tt==='cho')]`); thu('Giao việc: agent chạy xong, bài vào Chờ duyệt', r[0] === 'xong' && r[1], r);
thu('Không báo lỗi mã', b.loi.length === n0, b.loi.slice(n0));
/* quyền theo vai trò */
r = await b.js(`const ra={};for(const v of ['Chăm sóc và bán hàng','Quản lý nội dung','Kế toán','Giảng viên']){HT.dangXuat();location.hash='dang-nhap';UI.ve();await ngu(400);$$('button').find(x=>x.textContent.includes(v)).click();await ngu(700);ra[v]=$$('#nav .mn').map(a=>a.getAttribute('href')).filter(h=>/^#ai-/.test(h))}HT.dangXuat();UI.ve();await ngu(300);$$('button').find(x=>/Chủ sở hữu/.test(x.textContent)).click();await ngu(700);return ra`);
thu('Vai trò: bán hàng thấy chat, không thấy nội dung; nội dung thấy video, không thấy quảng cáo; giảng viên không thấy AI', r['Chăm sóc và bán hàng'].includes('#ai-chat') && !r['Chăm sóc và bán hàng'].includes('#ai-noi-dung') && r['Quản lý nội dung'].includes('#ai-video') && !r['Quản lý nội dung'].includes('#ai-ads') && !r['Giảng viên'].length, r);
if (ANH) { await chup('1-bang-dieu-khien.jpg', 'bang-dieu-khien'); await chup('2-trung-tam-ai.jpg', 'ai-trung-tam'); await chup('3-hop-thu.jpg', 'ai-chat'); await chup('4-do-luong.jpg', 'ai-do-luong'); await chup('5-duyet.jpg', 'ai-duyet'); await chup('6-noi-dung.jpg', 'ai-noi-dung'); await chup('7-thong-ke-ads.jpg', 'ai-ads-so'); await chup('8-dieu-phoi.jpg', 'ai-dieu-phoi'); }
/* khung điện thoại và trang Người dùng */
await b.js(`location.hash='ai-chat';await ngu(400);$('.xem9 [data-m9=dt]').click();await ngu(2600)`); r = await b.js(`const f=$('dialog.xemk iframe'),W=f.contentWindow;return [W.innerWidth,W.document.documentElement.scrollWidth,(W.document.querySelector('#main h1')||{}).textContent,!!W.AG]`); thu('Khung điện thoại chạy cả màn AI', r[0] === 390 && r[1] <= 390 && r[2] === 'Hộp thư khách hàng' && r[3], r);
if (ANH) await b.chup('anh/9-dien-thoai.jpg');
await b.js(`$('dialog.xemk [data-m9=mt]').click();await ngu(800)`);
await b.js(`location.hash='hoc-vien';await ngu(400);$('.xem9 [data-g9=kh]').click();await ngu(2500)`); r = await b.js(`return [$$('body>iframe').length]`); thu('Bấm Người dùng: trang học viên mở trong file', r[0] === 1, r);
await b.js(`const f=$$('body>iframe').pop();f.contentWindow.document.querySelector('.xem9 [data-g9=qt]').click()`); await new Promise(x => setTimeout(x, 2000));
/* đóng mở lại */
r = await b.js(`return [AG.A.nk.length,HT.S.lh.filter(l=>/AI Agentic/.test(l.trang)).length]`); const nk = r[0];
await b.mo('about:blank', .2); await b.mo(url + '#ai-nhat-ky', 2); r = await b.js(`return [AG.A.nk.length,HT.S.lh.filter(l=>/AI Agentic/.test(l.trang)).length,!!$('.vaoc'),$('#main h1').textContent]`); thu('Đóng mở lại: phiên, dữ liệu AI và liên hệ từ chat còn nguyên', r[0] >= nk && r[1] >= 1 && !r[2] && r[3] === 'Lịch sử hoạt động AI', r);
console.log(`\n${dat} đạt, ${hong} hỏng. Lỗi JS:`, JSON.stringify([...new Set(b.loi)].slice(0, 8))); b.dong(); process.exit(hong ? 1 : 0);
