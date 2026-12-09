/* 나도컷 꼬리말 사업자 정보 칸 (전자상거래법 표기). 약관·작가 페이지·없는 쪽·웹툰관(webtoon/, ../biz.js)이 같이 쓴다. 첫 화면(index.html)·충전(points.html)은 안에 같은 값을 둔다.
   대표자 이름은 법에 필요한 이 칸에만 쓴다(CLAUDE.md 철칙 5 예외). 저장소에는 자리표시({…})만 둔다 — 실제 값은 배포 사본에 node tools/fill-biz.js 로 채운다.
   자리표시가 하나라도 남아 있으면 칸을 보여 주지 않는다. */
const NADO_BIZ = { name: '에이티알노바(ATR NOVA)', ceo: '김지현', reg: '710-08-03643', mail: '2026-부산금정-0546', addr: '부산광역시 금정구 금강로578번길 20-6, 402호(구서동, 홍원주택)', cs: '1866-3826 · help@nadotool.com', email: 'help@nadotool.com' };
// 한국어가 원본, 영어는 번역 (철칙 2). 첫 화면·충전 화면의 'biz' 문구와 같다
const NADO_BIZ_TEXT = {
  ko: '상호 {name} · 대표자 {ceo} · 사업자등록번호 {reg} · 통신판매업 신고 {mail} · 주소 {addr} · 고객센터 {cs}',
  en: 'Company {name} · CEO {ceo} · Business reg. no. {reg} · Mail-order reg. {mail} · Address {addr} · Support {cs}',
};
function fillBiz(lang) {
  const ready = Object.values(NADO_BIZ).every(v => v && !/^\{.*\}$/.test(v));
  const text = (NADO_BIZ_TEXT[lang] || NADO_BIZ_TEXT.ko).replace(/\{(\w+)\}/g, (_, k) => NADO_BIZ[k]);
  document.querySelectorAll('[data-biz]').forEach(e => { e.hidden = !ready; e.textContent = ready ? text : ''; });
}
