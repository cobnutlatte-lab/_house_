/* ---- 54 화면 겉모습: 집·지구대(현실)는 지금처럼 흰 바탕, 우리집 안에서는 상세 카드와 같은 크림색 종이와 갈색 */
document.head.insertAdjacentHTML('beforeend',`<style>
#play header,#panel,.sheet,.pad button,.sm button,.ib,.big,.ch,.tab{transition:background-color .6s,border-color .6s,color .6s}
#app.uri{--bg:#efe4cf}
#app.uri #play header{background:#f3ead8;border-bottom-color:#c9b48f}
#app.uri #place{color:#3b2a18}#app.uri #phase{color:#7a6248}
#app.uri .ib{background:#fbf6ea;border-color:#b9a27c}#app.uri .ib svg{stroke:#5a3a22}
#app.uri #panel{background:#f3ead8;border-top-color:#c9b48f}
#app.uri #msg{color:#3b2a18}
#app.uri .pad button{background:#fbf6ea;border-color:#b9a27c;color:#5a3a22}
#app.uri .big{background:#5a3a22;border-color:#5a3a22;color:#f8efdc}
#app.uri .sm button{background:#fbf6ea;border-color:#b9a27c;color:#3b2a18}
#app.uri .sheet{background:#fbf6ea;border-top-color:#5a3a22;color:#2e2116}
#app.uri .ch{background:#fffaf0;border-color:#b9a27c}
#app.uri .tab{background:#fffaf0;border-color:#b9a27c}#app.uri .tab.on{background:#5a3a22;border-color:#5a3a22;color:#f8efdc}
#app.uri .portrait{border-color:#b9a27c}
#view.artOn .chip.snd{box-shadow:0 0 0 1px #f4eee255}
#title .art{overflow:hidden;background-size:auto 112%!important;background-position:50% 70%!important}
#title .art .tl{top:-8.4%!important;bottom:auto!important;height:112%!important}
</style>`);
{const r54=render;render=function(){const v=r54.apply(this,arguments);try{$('app').classList.toggle('uri',!!(S&&!REAL()))}catch(e){}return v}}
