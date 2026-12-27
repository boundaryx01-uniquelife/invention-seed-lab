// 시험용 가짜 Claude: 저장은 이 창 안에서만, 답은 정해진 예시
(() => {
  const data = window.__seed || {}; const subs = {};
  const snap = (c) => ({ docs: Object.entries(data[c] || {}).map(([id, d]) => ({ id, exists: true, data: () => Object.freeze({ ...d }) })) });
  const fire = (c) => (subs[c] || []).forEach((f) => setTimeout(() => f(snap(c)), 30));
  const db = {
    doc: (p) => { const [c, id] = p.split("/"); return { set: async (d) => { if (window.__dbfail) throw { code: "unavailable" }; if (new TextEncoder().encode(JSON.stringify(d)).length > 262144) throw { code: "too_large" }; (data[c] ||= {})[id] = JSON.parse(JSON.stringify(d)); fire(c); }, delete: async () => { delete (data[c] || {})[id]; fire(c); } }; },
    collection: (c) => ({ limit: () => ({ onSnapshot: (ok) => { (subs[c] ||= []).push(ok); setTimeout(() => ok(snap(c)), 50); return () => {}; } }) }),
  };
  const idea = (n) => ({ title: `시험 아이디어 ${n}`, category: "생활안전", problem: "비 오는 날 현관 바닥이 젖어 미끄럽다.", contradiction: "우산을 바로 접으면 빨리 들어가지만 바닥이 젖는다", triz: [{ no: 25, name: "셀프서비스", how: "떨어진 물의 무게가 받침을 당긴다" }], core: "물이 모이면 무게로 받침이 기울어 물길이 열린다.", principle: "지레와 무게중심", ideal: "", real: "가로 30센티 합판 받침", proto: ["그리기", "자르기", "붙이기", "재기"], materials: ["합판", "경첩"], cost: "약 9,000원", diff: "easy", test: "10번씩 물 무게를 재서 수건과 견준다", check: "물 50그램이면 기운다", prior: [{ name: "우산 비닐", what: "비닐을 씌운다", url: "https://example.com/a", same: "다름" }], gap: "비닐이 필요 없다", risk: "작은 양에는 안 기운다", keywords: { patent: ["우산 물받이"], winner: ["우산꽂이"], product: ["우산 물받이"] } });
  const wait = (ms, sig) => new Promise((r, j) => { const t = setTimeout(r, ms); sig?.addEventListener("abort", () => { clearTimeout(t); j({ code: "cancelled" }); }); });
  const slow = window.__fast ? 5 : 1500; window.__calls = [];
  const sample = {
    limits: async () => ({ webSearch: true }),
    json: async (p, o = {}) => {
      window.__calls.push({ p, o }); await wait(slow, o.signal); o.onText?.({ text: "가".repeat(900) }); await wait(slow, o.signal);
      if (window.__fail?.(p)) throw { code: "rate_limited" };
      const T0 = { what: "물병을 10번 놓는다", min: 5, items: ["물병"], measure: "넘어진 횟수", unit: "번", bands: [{ to: 3, next: "stop", say: "공짜 방법이 이긴다" }, { to: 7, next: "narrow", say: "반쯤 된다" }, { to: null, next: "keep", say: "할 일이 있다" }], assume: "여유 1.5배", free: "그냥 놓기", safe: "" };
      if (p.includes('{"probs":')) return { probs: [1, 2, 3].map((n) => ({ kind: "정말 되나", text: `정말 ${n}번 될까?`, why: "계산하니 모자란다", sure: "계산만 함" })) };
      if (p.includes('{"paths":')) return { paths: [1, 2, 3].map((n) => ({ how: `길 ${n}: 턱을 ${n}cm 줄인다 ${p.length}`, triz: "3 국소적 성질", gain: "더 버틴다", lose: "무겁다", narrow: n === 3 ? "허리를 굽히기 힘든 분이 쉬지 못한다" : "", test: n === 2 ? { what: "재기", bands: [] } : T0 })) };
      if (p.includes('답: {"test":')) return { test: { ...T0, what: "작은 시험", min: 3 } };
      if (p.includes('"q1"')) return { q1: { a: false, b: false, c: false, d: true, e: true, f: true }, q2: { a: 5, b: 44, c: 30, d: 60 }, q3: { area: 300, water: 1.5, holes: 6 }, q4: { a: 7, b: 8, c: 4, d: 18, e: 19, f: 9, g: 31, h: 36, i: 37, j: 1 } };
      if (p.includes('다른 AI의 답')) return { same: "없음", why: "작동이 다르다" };
      if (p.includes('"directions"')) return { contradiction: "ㄱ", cause: "ㄴ", directions: Array.from({ length: 8 }, (_, i) => ({ how: `방향 ${i + 1}: 물의 무게로 스스로 열리게 한다`, no: i + 1, name: "분할", weak: "약함" })), words: ["우산 물받이"] };
      if (p.includes('"scores"')) { const n = JSON.parse(p.match(/<아이디어>\n([\s\S]*?)\n<\/아이디어>/)[1]).length; return { scores: Array.from({ length: n }, (_, k) => ({ n: k, clarity: 4, novelty: 3.5, feasible: 4, contest: 3.5, patent: 3, grow: 3.5, good: "재기 쉽다", bad: "이미 비슷한 것이 있다", fix: "물을 모으는 각도를 정한다" })) }; }
      if (p.includes('"qa":'))  return { experiment: ["알아볼 것: 각도", "바꿀 것: 10, 20, 30도"], gwa: "원리를 재요", jeon: "쓸모가 있어요", demo: "물을 부으면 열려요", qa: [1, 2, 3, 4, 5].map((n) => ({ q: `물음 ${n}?`, a: "아직 안 쟀어요" })) };
      if (p.includes('"experiment"')) return { summary: "각도를 바꿔 적은 물에도 열리게 했다.", changes: ["각도 조절"], idea: { ...idea("고친 판") }, experiment: ["각도를 바꾼다", "물 무게를 잰다"], contest: { gwa: "잰 값", jeon: "생활에서 쓰임" }, guide: ["왜 기울까?"], first: "컵으로 먼저 해 본다" };
      if (p.includes('"ideas"')) return { ideas: [1, 2, 3].map(idea) };
      if (p.includes("새로 찾는다")) return { found: [{ t: "새로 찾은 불편", sc: "누가 불편하다", pl: "교실", fh: "없음", ew: "없음", me: "시간", url: "https://example.com/x" }] };
      return { found: [{ name: "우산 비닐", what: "비닐을 씌운다", url: "https://example.com/a" }], note: "" };
    },
  };
  const room = { canSendToClaudeSession: async () => (window.__room ? "available" : "off"), sendToClaudeSession: async (d) => { window.__sent = d; } };
  window.claude = { use: async (n) => ({ db, sample, room })[n] || null };
})();
