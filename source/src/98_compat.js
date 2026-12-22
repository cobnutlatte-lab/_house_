/* ---- 98 화면 손질: 그림 없는 카드, 오래된 브라우저용 대체 규칙 */
document.head.insertAdjacentHTML('beforeend',`<style>
/* 그림이 없는 카드(나비 벽·매트리스 밑 등): 빈 액자 대신 이름표만 */
#cdim.na .dc-frame{padding:0;height:20px;background:none!important;box-shadow:none!important}
#cdim.na .dc-frame::before{display:none}
html{-webkit-text-size-adjust:100%;text-size-adjust:100%}
/* 시트가 화면보다 길면 맨 위 문서 탭이 눌려 사라지던 것: 자식은 줄어들지 않고 시트가 스크롤된다 */
.sheet>*{flex-shrink:0}
/* inset을 모르는 브라우저 */
@supports not (inset:0){
 .scr,#tint,#art,.dim,#cdim,#outro,#outro .oxc,#outro .oxo,#outro .oxv,#outro .oxhand .oxarm,#outro .oxwet,#title .art .nz,#title .art .sx,#title .art .slit,#title .art .slit .pg,#title .art .slit .ed,#endp,#endp .still,#title .art .tl,#papL{top:0;right:0;bottom:0;left:0}
 .mk i,.dc-frame::before{top:5px;right:5px;bottom:5px;left:5px}
}
/* aspect-ratio를 모르는 브라우저: 정사각 칸은 최소 높이로 */
@supports not (aspect-ratio:1){
 .it,#cpz .slide button,#cpz .kt button{min-height:52px}
 .dc-mat #cimg{height:0;padding-top:80%}
 .dc-card:has(#cpz button) .dc-mat #cimg{padding-top:62.5%}
}
</style>`);
