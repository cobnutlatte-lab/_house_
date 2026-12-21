/* ---- 12 타이틀 제목: 책 표지처럼. 작은 머리글 + 넓게 띄운 명조 제목 + 가는 줄 */
document.head.insertAdjacentHTML('beforeend',`<style>
#title .art{padding-top:max(26px,env(safe-area-inset-top))}
#title[data-tv="A"] h1{font:500 40px/1 "Noto Serif KR",serif;letter-spacing:.45em;text-shadow:0 1px 6px #0007;padding-left:.45em}
#title[data-tv="A"] .tsub{order:-1;margin:0 0 12px;font:500 11px/1 "Noto Serif KR",serif;letter-spacing:.5em;color:#e8dcc4bb}
#title[data-tv="A"] h1::after{content:"";display:block;width:56px;height:1px;margin:14px auto 0;background:#e8dcc488}
</style>`);
{const t=$('title');t.dataset.tv='A';const h=$('th1');if(h&&!$('tsub')){const s=document.createElement('p');s.className='tsub';s.id='tsub';s.textContent='늪 건너 신부님 댁';h.insertAdjacentElement('afterend',s)}}
