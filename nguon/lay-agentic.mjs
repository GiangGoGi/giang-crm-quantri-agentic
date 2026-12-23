// Lấy CẤU HÌNH (không lấy dữ liệu khách) từ Giang Agentic AI đang chạy ở máy này, ghi ra nguon/agentic-goc.json.
// Chạy khi Agentic đang bật (pnpm dev, cổng API 8787):   node nguon/lay-agentic.mjs
// Chỉ giữ tên, mô tả, mức tự chủ, luật... Bỏ mọi id, đường dẫn máy, token, nội dung chat, số điện thoại.
import { writeFileSync } from 'node:fs';
const API = process.env.AGENTIC_API || 'http://localhost:8787';
const lay = async p => { const r = await fetch(API + '/v1/' + p, { headers: { Origin: 'http://localhost:5173' } }); if (!r.ok) throw new Error(p + ': ' + r.status); return r.json(); };
const cat = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s; };

const [agents, orchestra, skills, autos, channels, platforms, jev, overview, dna, autopilot, llm, mcp, vaults] = await Promise.all(
  ['agents', 'orchestra', 'skills', 'automations', 'channels', 'platforms', 'jev/stats', 'overview', 'dna', 'autopilot', 'llm', 'mcp-keys', 'brain/vaults'].map(lay));

const d = dna.data || {};
const ra = {
  lay: new Date().toISOString().slice(0, 10),
  agent: agents.map(a => ({ k: a.key, ten: a.label, mo: cat(a.description, 160), buoc: a.stage, tu: a.autonomy, tang: a.tier, model: a.model, cc: a.tools, ns: a.tokenBudgetDay })),
  nhom: orchestra.groups.map(g => ({ k: g.key, ten: g.label, mo: g.sub, agent: g.agents, viec: g.jobs || [], tu: g.autonomy })),
  skill: (skills.skills || []).map(s => ({ k: s.key, nhom: s.grp, loai: s.kind, mo: cat(s.description, 150), kb: Math.round((s.size || 0) / 1024) })),
  luat: autos.items.map(a => ({ ten: a.name, loai: a.type, tt: a.status, che: a.mode, dk: (a.config.conditions || []).map(c => `${c.metric.toUpperCase()} ${c.window === 'today' ? 'hôm nay' : c.window} ${c.op} ${c.ref ? (c.ref === 'target_cpa' ? 'CPA mục tiêu' : c.ref) + ' × ' + c.factor : c.value}${c.consecutiveDays ? `, ${c.consecutiveDays} ngày liền` : ''}`), pct: a.config.pct || 0, tran: a.config.maxBudget || 0, chi: a.config.minSpend || 0 })),
  kenh: channels.map(c => ({ nen: c.platform, loai: c.kind, ten: c.name })),
  nenTang: platforms.map(p => ({ k: p.key, ten: p.name, nhom: p.category, mau: p.color, mo: cat(p.description, 170), kn: p.capabilities || [] })),
  jev: Object.entries(jev.purposes || {}).map(([k, v]) => ({ k, ten: v })),
  buoc: overview.stages.map(s => ({ n: s.n, k: s.key, ten: s.label })),
  mucTieuNam: overview.goal ? overview.goal.yearTarget : 0,
  dna: { cty: d.company?.name, brand: d.company?.brand, nganh: d.company?.industry, slogan: d.company?.slogan, dinhVi: cat(d.positioning, 420), suMenh: cat(d.mission, 300),
    khach: (d.audience || []).map(a => ({ ten: a.name, dau: (a.pains || []).slice(0, 4).map(x => cat(x, 120)), muon: (a.desires || a.goals || []).slice(0, 3).map(x => cat(x, 120)) })),
    giong: d.voice?.style || [], nen: (d.voice?.do || []).slice(0, 4).map(x => cat(x, 130)), cam: (d.forbiddenClaims || []).slice(0, 10), mo: (d.offers || []).slice(0, 4).map(x => cat(x, 130)), qua: cat(d.leadMagnet, 160), cta: cat(d.cta?.text, 160),
    khac: (d.differentiators || []).slice(0, 4).map(x => cat(x, 150)), sp: (d.products || []).map(x => ({ k: x.key, ten: x.name, mo: cat(x.summary, 160) })), cho: (d.pendingConfirmations || []).map(x => cat(x, 120)) },
  laiTuDong: { bat: autopilot.settings.enabled, nhip: autopilot.settings.cadence, dangNgay: autopilot.settings.platforms, video: autopilot.settings.videoMode, kiemDuyet: autopilot.settings.approvalGate, toiDaMucTieu: autopilot.settings.maxGoalsPerDay, telegram: autopilot.settings.notifyTelegram, viral: autopilot.settings.viralLoop },
  ai: { nha: llm.settings.provider, model: llm.settings.models, suy: llm.settings.effort },
  mcp: (mcp.scopes || []).map(s => ({ nen: s.platform, ten: s.name, mo: s.desc, quyen: s.perms.map(p => p.label) })),
  nao: (vaults.folders || []).map(f => ({ ten: f.name, mo: cat(f.about, 140) })), soGhiChu: (vaults.vaults || [])[0]?.notes || 0
};
writeFileSync(new URL('./agentic-goc.json', import.meta.url), JSON.stringify(ra, null, 1));
console.log(`agentic-goc.json: ${ra.agent.length} agent · ${ra.nhom.length} nhóm điều phối · ${ra.skill.length} skill · ${ra.luat.length} luật ads · ${ra.kenh.length} kênh · ${ra.nenTang.length} nền tảng`);
