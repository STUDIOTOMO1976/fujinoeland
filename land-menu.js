/* 藤江公式メニュー | Shared by the map, recipes and classroom pages. */
(() => {
  'use strict';
  if(document.getElementById('flOfficial'))return;
  const park=document.getElementById('park');
  const mobile=matchMedia('(max-width:991px),(hover:none) and (pointer:coarse)');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const style=document.createElement('style');
  style.textContent=`/* The shared official navigation floats over the page. It never moves the map. */
#flOfficial{
  --height:76px;--logo:174px;--safe:env(safe-area-inset-bottom,0px);
  position:fixed;inset:0 0 auto;z-index:80;
  color:#111;letter-spacing:0;text-align:left;
  font:700 15px/1.45 "Noto Sans JP","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Yu Gothic",Meiryo,sans-serif;
  transform:translateY(-100%);pointer-events:none
}
#flOfficial,#flOfficial *{box-sizing:border-box}
#flOfficial[hidden],#flOfficial [hidden]{display:none!important}
#flOfficial :is(a,button){
  display:flex;align-items:center;justify-content:flex-start;gap:10px;cursor:pointer;
  font:inherit;letter-spacing:0;color:inherit;text-align:left;text-decoration:none;text-shadow:none;
  padding:0;margin:0;min-width:0;min-height:0;border:0;border-radius:0;background:transparent;
  appearance:none;box-shadow:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent
}
#flOfficial :is(a,button):focus-visible{outline:3px solid #1479aa;outline-offset:-3px}
#flOfficial .fn-bar{
  height:var(--height);background:#fff;visibility:hidden;display:flex;
  align-items:center;justify-content:space-between;padding-inline:max(2%,(100% - 1100px)/2)
}
#flOfficial.is-open{transform:translateY(0);pointer-events:auto}
#flOfficial.is-open .fn-bar{visibility:visible;box-shadow:0 3px 14px #142d4a1a,0 1px #142d4a15}
#flOfficial .fn-tab{
  position:absolute;left:50%;top:100%;transform:translateX(-50%);
  color:#174966;pointer-events:auto;justify-content:center;gap:7px;
  background:#fffffff5;width:70px;height:11px;border-radius:0 0 15px 15px;
  box-shadow:0 2px 5px #0c325327;touch-action:none;user-select:none;-webkit-user-select:none
}
#flOfficial .fn-tab:before{content:"";width:24px;height:3px;background:#5283a1;border-radius:5px}
#flOfficial .fn-tab span,#flOfficial .fn-step,#flOfficial .fn-symbol{display:none}
#flOfficial .fn-tab:focus-visible{height:34px;width:140px}
#flOfficial .fn-tab:focus-visible span{display:block;font-size:13px}
#flOfficial .fn-logo{width:var(--logo);flex:none}
#flOfficial .fn-logo img{width:100%;height:auto;display:block;border-radius:0;background:transparent;object-fit:contain}
#flOfficial .fn-nav{width:auto;min-height:0;display:flex;flex-flow:row nowrap;align-items:center;justify-content:flex-start;gap:6px;margin:0 36px 0 0;padding:0;font:inherit}
#flOfficial .fn-item{position:relative;flex:none}
#flOfficial .fn-warm{color:#cd4a00}
#flOfficial .fn-blue{color:#064c96}
#flOfficial .fn-item>:is(a,button){min-height:44px;padding-inline:5px;gap:11px;white-space:nowrap}
#flOfficial .fn-trigger:after,#flOfficial .fn-step:after{
  content:"";display:block;width:7px;height:7px;transform:translateY(-2px) rotate(45deg);
  border:solid #111;border-width:0 1.7px 1.7px 0;margin-right:4px
}
#flOfficial .fn-trigger[aria-expanded=true]:after{transform:translateY(2px) rotate(225deg)}
#flOfficial .fn-trigger[aria-expanded=true]:before{
  content:"";position:absolute;bottom:-10px;left:50%;transform:translateX(-50%);
  border:9px solid transparent;border-bottom:13px solid #111
}
#flOfficial .fn-sub{
  position:absolute;top:calc(100% + 10px);left:50%;transform:translateX(-50%);
  border-radius:13px;box-shadow:0 6px 24px #132a432b;background:white;color:#111;min-width:222px;width:max-content;
  max-height:calc(100vh - var(--height) - 8px);max-height:calc(100dvh - var(--height) - 8px);
  overflow:auto;overscroll-behavior:contain;padding:10px
}
#flOfficial .fn-item:nth-last-child(2) .fn-sub{left:auto;right:0;transform:none}
#flOfficial .fn-sub a{min-height:34px;font-size:14px;font-weight:400;line-height:1.5;padding:5px 8px;gap:10px;border-radius:6px;white-space:nowrap}
#flOfficial .fn-sub:not(#fn-panel-4) a:first-child{background:#f1f7fb;color:#123e57;justify-content:center;font-size:16px;font-weight:700;margin-bottom:4px}
#flOfficial .fn-sub:not(#fn-panel-4) a+a span:before{
  content:"";display:inline-block;width:.42em;height:.42em;border-right:1.5px solid;
  border-top:1.5px solid;transform:translateY(-.1em) rotate(45deg);margin-right:6px
}
#flOfficial .fn-sub svg{height:16px;width:16px;display:block;flex:none;stroke:currentColor;fill:none}
@media(hover:hover){
  #flOfficial .fn-item>a:hover,#flOfficial .fn-trigger:hover{color:#12639a}
  #flOfficial .fn-item .fn-sub a:hover{background:#fff4e8;color:#a03e00}
}
@media(min-width:992px) and (max-width:1199px){
  #flOfficial{--logo:144px;--height:68px;font-size:14px}
  #flOfficial .fn-nav{gap:3px;margin-right:0}
}
@media(max-width:991px),(hover:none) and (pointer:coarse){
  #flOfficial{--height:66px;inset:auto 0 0;transform:translateY(100%);color:#173b52;font-size:12px}
  #flOfficial .fn-bar{
    padding:0 max(3px,env(safe-area-inset-right)) var(--safe) max(3px,env(safe-area-inset-left));
    height:calc(var(--height) + var(--safe));box-shadow:0 -2px 14px #14345524;
    border-radius:17px 17px 0 0
  }
  #flOfficial .fn-logo{display:none}
  #flOfficial .fn-tab{
    top:auto;bottom:100%;width:142px;height:calc(36px + var(--safe));padding:0 0 var(--safe);
    border-radius:19px 19px 0 0;box-shadow:0 -2px 10px #183e5d29;
    color:#174765;background:#fff;font-size:13px
  }
  #flOfficial .fn-tab:before{width:8px;height:8px;transform:translateY(2px) rotate(45deg);border:solid currentColor;border-width:2px 0 0 2px;border-radius:0;background:none}
  #flOfficial .fn-tab span{display:block}
  #flOfficial.is-open .fn-tab{height:36px;padding:0}
  #flOfficial.is-open .fn-tab:before{transform:translateY(-2px) rotate(225deg)}
  #flOfficial.has-panel .fn-tab{visibility:hidden}
  #flOfficial .fn-sub{z-index:1}
  #flOfficial.has-panel .fn-bar{border-radius:0;border-top:1px solid #dce7ef}
  #flOfficial .fn-nav{
    flex:1;min-width:0;overflow-x:auto;overscroll-behavior-x:contain;
    -webkit-overflow-scrolling:touch;scrollbar-width:none;scroll-snap-type:x proximity;
    gap:0;margin:0;touch-action:pan-x pinch-zoom
  }
  #flOfficial .fn-nav::-webkit-scrollbar{display:none}
  #flOfficial .fn-item{position:static;scroll-snap-align:start;flex:0 0 calc(100% / var(--slots,9));min-width:0}
  #flOfficial .fn-item>:is(a,button){
    flex-direction:column;justify-content:center;gap:4px;padding:4px 0;
    width:100%;height:58px;min-width:64px;position:relative;border-radius:11px;
    touch-action:pan-x pinch-zoom;font-size:var(--label,12px)
  }
  #flOfficial .fn-item:nth-child(4)>button{letter-spacing:-.025em}
  #flOfficial .fn-symbol{display:block;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  #flOfficial .fn-trigger:after,#flOfficial .fn-trigger[aria-expanded=true]:before{display:none}
  #flOfficial .fn-trigger[aria-expanded=true]{background:#eaf4fc;color:#064c96}
  #flOfficial .fn-step{display:flex;min-width:29px;height:52px;justify-content:center;flex:none}
  #flOfficial .fn-step:after{margin:0;transform:rotate(-45deg);height:9px;width:9px;border-color:#316383}
  #flOfficial .fn-step:first-of-type:after{transform:rotate(135deg)}
  #flOfficial .fn-step:disabled{opacity:.2;cursor:default}
  #flOfficial .fn-item .fn-sub,#flOfficial .fn-item:nth-last-child(2) .fn-sub{
    inset:auto 0 100%;width:100%;max-width:540px;min-width:0;margin:auto;
    border-radius:20px 20px 0 0;transform:none;box-shadow:0 -8px 25px #0b23342b;
    padding:12px max(14px,env(safe-area-inset-right)) 9px max(14px,env(safe-area-inset-left));
    max-height:65vh;max-height:min(66dvh,calc(100dvh - var(--height) - var(--safe) - env(safe-area-inset-top) - 16px));
    touch-action:pan-y pinch-zoom
  }
  #flOfficial .fn-sub a{min-height:44px;padding:8px 12px;font-size:15px;white-space:normal}
  #flOfficial .fn-sub a+a{border-top:1px solid #eaf0f4;border-radius:0}
  #flOfficial.has-panel .fn-shade{
    position:absolute;inset:auto 0 100%;height:100vh;
    background:rgba(11,32,58,.2);z-index:-1
  }
  body:has(#flOfficial) #park.park:not(.hidden){
    box-shadow:0 90px 0 0 white;
    height:calc(100vh - 36px - env(safe-area-inset-bottom))!important;
    height:calc(100dvh - 36px - env(safe-area-inset-bottom))!important;
    padding-bottom:0!important
  }
  #flOfficial:has(~ #park):not(.is-open) .fn-tab{
    width:100%;border-radius:0;border-top:1px solid #d8e3ec;
    box-shadow:0 -2px 10px #15314c0c
  }
  body:has(#flOfficial):not(:has(#park)) > footer{padding-bottom:calc(48px + env(safe-area-inset-bottom))}
}
@media(prefers-reduced-motion:no-preference){
  #flOfficial{transition:transform .21s cubic-bezier(.22,.72,.24,1)}
  #flOfficial .fn-bar{transition:visibility 0s .21s}
  #flOfficial.is-open .fn-bar{transition-delay:0s}
}
@media print{#flOfficial{display:none!important}}
`;
  document.head.append(style);

  const head=document.createElement('div');
  head.id='flOfficial';
  head.innerHTML=`
    <div class="fn-shade" aria-hidden="true"></div>
    <button type="button" class="fn-tab" aria-expanded="false" aria-controls="fn-bar"
      aria-label="藤江公式メニューを開く"><span>公式メニュー</span></button>
    <div class="fn-bar" id="fn-bar" inert>
      <a class="fn-logo" href="https://www.fujinoe.com/">
        <img width="1208" height="390" alt="株式会社藤江 ホーム" decoding="async" fetchpriority="low">
      </a>
      <button type="button" class="fn-step" aria-label="前のメニュー項目へ" aria-controls="fn-global"></button>
      <nav class="fn-nav" id="fn-global" aria-label="グローバルナビゲーション">
<div class="fn-item"><a href="https://www.fujinoe.com/">HOME</a></div>
<div class="fn-item"><a href="https://www.fujinoe.com/company.html">会社案内</a></div>
<div class="fn-item"><button class="fn-trigger" type="button" aria-expanded="false" aria-controls="fn-panel-2">お仕事内容</button><div class="fn-sub" id="fn-panel-2" hidden>
<a href="https://www.fujinoe.com/works.html"><span>お仕事内容</span></a>
<a href="https://www.fujinoe.com/strength.html"><span>ふじのえの想い</span></a>
<a href="https://www.fujinoe.com/works/syokuiku.html"><span>食育活動</span></a>
<a href="https://www.fujinoe.com/works/sdgs.html"><span>SDGs＆CSR</span></a>
<a href="https://www.fujinoe.com/works/iso.html"><span>品質管理</span></a>
<a href="https://www.fujinoe.com/works/eiseikanri.html"><span>衛生管理</span></a>
<a href="https://www.fujinoe.com/works/kennkoukei.html"><span>健康経営</span></a>
<a href="https://www.fujinoe.com/works/mental.html"><span>メンタルヘルス</span></a>
</div></div>
<div class="fn-item"><button class="fn-trigger" type="button" aria-expanded="false" aria-controls="fn-panel-3">ふじのえランド</button><div class="fn-sub" id="fn-panel-3" hidden>
<a href="./index.html#park" data-booth="park"><span>ふじのえランド</span></a>
<a href="https://studiotomo1976.github.io/school-lunch-cook/" target="_blank" rel="noopener noreferrer" data-booth="game"><span>SCHOOL LUNCH COOK</span></a>
<a href="https://studiotomo1976.github.io/FAD/" target="_blank" rel="noopener noreferrer" data-booth="advance"><span>FU-PYON ADVENTURE</span></a>
<a href="https://studiotomo1976.github.io/FMA/" target="_blank" rel="noopener noreferrer" data-booth="foodmatch"><span>FU-PYON MATCH</span></a>
<a href="https://studiotomo1976.github.io/FKH/" target="_blank" rel="noopener noreferrer" data-booth="explore"><span>給食室のひみつ</span></a>
<a href="https://studiotomo1976.github.io/FM/" target="_blank" rel="noopener noreferrer" data-booth="illustrations"><span>給食ミュージアム</span></a>
<a href="https://studiotomo1976.github.io/FQ/" target="_blank" rel="noopener noreferrer" data-booth="quiz"><span>給食クイズ</span></a>
<a href="./index.html#gacha" data-booth="gacha"><span>ふじのえガチャ</span></a>
<a href="https://studiotomo1976.github.io/lp/gakumira/" target="_blank" rel="external noopener noreferrer"><span>学校給食未来録</span></a>
<a href="./index.html#characters" data-booth="characters"><span>キャラクター紹介</span></a>
<a href="./recipes.html" data-booth="recipe"><span>給食レシピ</span></a>
<a href="./shokuiku.html"><span>食育教材</span></a>
</div></div>
<div class="fn-item"><button class="fn-trigger" type="button" aria-expanded="false" aria-controls="fn-panel-4">SNS</button><div class="fn-sub" id="fn-panel-4" hidden>
<a href="https://www.instagram.com/fujinoe1976/" target="_blank" rel="external noopener noreferrer"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.8" r=".65"/></svg><span>Instagram</span></a>
<a href="https://www.youtube.com/channel/UCtdTrKtPgWd4hHwuv9qFtww/videos" target="_blank" rel="external noopener noreferrer"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="m10 9 5 3-5 3z" fill="white" stroke="white"/></svg><span>YouTube</span></a>
<a href="https://www.tiktok.com/@fujinoe_official" target="_blank" rel="external noopener noreferrer"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><path stroke-width="3.3" d="M14 3v13a4.5 4.5 0 1 1-5-4.5M14 3q.7 5.2 6 6"/></svg><span>TikTok</span></a>
<a href="https://store.line.me/stickershop/author/2053957/ja" target="_blank" rel="external noopener noreferrer" data-parent-sale><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2"><path d="M3 4h18v13H9l-6 4zM7 9h10M7 13h6"/></svg><span>LINEスタンプ（保護者向け・有料）</span></a>
</div></div>
<div class="fn-item fn-warm"><a href="https://studiotomo1976.github.io/recruit/?src=fujinoe#threeTap">求人検索</a></div>
<div class="fn-item fn-warm"><button class="fn-trigger" type="button" aria-expanded="false" aria-controls="fn-panel-6">中途・パート</button><div class="fn-sub" id="fn-panel-6" hidden>
<a href="https://studiotomo1976.github.io/recruit/?src=fujinoe"><span>中途・パート採用</span></a>
<a href="https://studiotomo1976.github.io/recruit/?src=fujinoe#guide"><span>就職ガイド</span></a>
<a href="https://studiotomo1976.github.io/recruit/?src=fujinoe#interviews"><span>先輩インタビュー</span></a>
<a href="https://studiotomo1976.github.io/recruit/?src=fujinoe#training"><span>研修制度</span></a>
<a href="https://studiotomo1976.github.io/recruit/?src=fujinoe#benefits"><span>福利厚生</span></a>
<a href="https://studiotomo1976.github.io/recruit/?src=fujinoe#inclusive"><span>障がい者採用</span></a>
<a href="https://studiotomo1976.github.io/recruit/?src=fujinoe#applyFlow"><span>応募の流れ</span></a>
<a href="https://job-gear.net/fujinoe/" target="_blank" rel="noopener noreferrer"><span>求人一覧</span></a>
</div></div>
<div class="fn-item fn-blue"><button class="fn-trigger" type="button" aria-expanded="false" aria-controls="fn-panel-7">新卒採用</button><div class="fn-sub" id="fn-panel-7" hidden>
<a href="https://studiotomo1976.github.io/recruit/newgrad/?src=fujinoe"><span>2028年卒 新卒採用</span></a>
<a href="https://studiotomo1976.github.io/recruit/newgrad/?src=fujinoe#jobs"><span>募集要項</span></a>
<a href="https://studiotomo1976.github.io/recruit/newgrad/?src=fujinoe#event"><span>説明会・座談会</span></a>
<a href="https://studiotomo1976.github.io/recruit/newgrad/?src=fujinoe#highschool"><span>高校生採用</span></a>
<a href="https://studiotomo1976.github.io/recruit/newgrad/?src=fujinoe#research"><span>企業研究</span></a>
<a href="https://studiotomo1976.github.io/recruit/newgrad/?src=fujinoe#training"><span>研修・キャリア</span></a>
<a href="https://job.mynavi.jp/28/pc/search/corp203111/outline.html" target="_blank" rel="noopener noreferrer"><span>マイナビ2028</span></a>
<a href="https://job.rikunabi.com/company_jobs/440097289/" target="_blank" rel="noopener noreferrer"><span>リクナビ</span></a>
</div></div>
<div class="fn-item"><a href="https://www.fujinoe.com/media/">ブログ</a></div>
</nav>
      <button type="button" class="fn-step" aria-label="次のメニュー項目へ" aria-controls="fn-global"></button>
    </div>`;
  const tab=head.querySelector('.fn-tab'),bar=head.querySelector('.fn-bar'),nav=head.querySelector('.fn-nav');
  const [prev,next]=head.querySelectorAll('.fn-step');
  const icons=[
    'M3 10 12 3l9 7v11h-6v-7H9v7H3Z',
    'M3 21h18M5 21V3h11v18M16 10h4v11M8.5 7h1m3 0h.5M8.5 11h1m3 0h.5M9 21v-5h3v5',
    'M3 10h18M5 10v7q0 3 3 3h8q3 0 3-3v-7M7 6q-2-1 0-3m5 3q-2-1 0-3m5 3q-2-1 0-3',
    'M3 21V9l4 2V8l5-6 5 6v3l4-2v12h-6v-4a3 3 0 0 0-6 0v4ZM12 9v1',
    'M9 10l6-3M9 14l6 3M9 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M21 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0M16 16l5 5',
    'M8 7V4h8v3M3 7h18v13H3ZM3 12q9 4 18 0M12 12v4',
    'M2 9l10-5 10 5-10 5ZM6 12v5q6 5 12 0v-5M22 9v7',
    'M5 3h14v18l-3-2-4 2-4-2-3 2ZM9 8h6m-6 4h6m-6 4h3'
  ];
  nav.querySelectorAll('.fn-item').forEach((item,i)=>{
    item.firstElementChild.insertAdjacentHTML('afterbegin',
      `<svg class="fn-symbol" aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[i]}"/></svg>`);
  });
  const logo=head.querySelector('.fn-logo img');
  function loadLogo(){
    if(!mobile.matches&&!logo.hasAttribute('src'))logo.src='./fl21/fujinoe-20261229.webp';
  }
  loadLogo();
  document.body.prepend(head);
  let panel=null,hideTimer=0,gesture=null;
  const open=()=>head.classList.contains('is-open');
  function expand(trigger){
    if(panel){
      panel.setAttribute('aria-expanded','false');
      panel.nextElementSibling.hidden=true;
    }
    panel=trigger;
    head.classList.toggle('has-panel',!!panel);
    if(panel){
      panel.setAttribute('aria-expanded','true');
      panel.nextElementSibling.hidden=false;
      panel.nextElementSibling.scrollTop=0;
    }
  }
  function arrows(){
    if(!mobile.matches||!open())return;
    prev.disabled=nav.scrollLeft<1;
    next.disabled=nav.scrollLeft+nav.clientWidth>=nav.scrollWidth-1;
  }
  function fitBar(){
    if(!mobile.matches||!open())return;
    prev.hidden=next.hidden=true;
    const slots=nav.clientWidth>=9*82?9:Math.max(3,Math.floor((nav.clientWidth-58)/74));
    prev.hidden=next.hidden=slots===9;
    nav.style.setProperty('--slots',slots);
    nav.style.setProperty('--label',Math.min(12,nav.clientWidth/slots/7-.05)+'px');
    arrows();
  }
  function reveal(){
    clearTimeout(hideTimer);hideTimer=0;
    if(head.hidden||open())return;
    head.classList.add('is-open');
    tab.setAttribute('aria-expanded','true');
    tab.setAttribute('aria-label','藤江公式メニューを閉じる');
    tab.firstElementChild.textContent='閉じる';
    bar.inert=false;
    if(mobile.matches){
      nav.scrollLeft=0;
      fitBar();
    }
  }
  function close(restore=false){
    clearTimeout(hideTimer);
    if(!open())return;
    expand(null);
    head.classList.remove('is-open');
    tab.setAttribute('aria-expanded','false');
    tab.setAttribute('aria-label','藤江公式メニューを開く');
    tab.firstElementChild.textContent='公式メニュー';
    if(restore)tab.focus({preventScroll:true});
    bar.inert=true;
  }
  function autoHide(delay){
    clearTimeout(hideTimer);
    hideTimer=setTimeout(()=>{
      hideTimer=0;
      if(!head.matches(':hover')&&!bar.querySelector(':focus-visible'))close();
    },delay);
  }
  const blockers=['#park.hidden','#attractionOverlay:not(.hidden)','#v18Back:not([hidden])',
    '#st25Overlay:not([hidden])','#st25SpotPreview:not([hidden])','#v18Popover:not([hidden])','dialog[open]'];
  function sync(){
    head.hidden=!!document.querySelector(blockers.join(','));
    if(head.hidden){gesture=null;close()}
  }
  const observer=new MutationObserver(sync);
  for(const el of document.querySelectorAll('#park,#attractionOverlay,#v18Back,#st25Overlay,#st25SpotPreview,#v18Popover,dialog')){
    observer.observe(el,{attributes:true,attributeFilter:['hidden','class','open']});
  }
  sync();
  // Click and keyboard access use the same controls in both layouts.
  head.querySelector('.fn-shade').addEventListener('click',()=>close(true));
  tab.addEventListener('click',()=>open()?close(true):reveal());
  head.addEventListener('keydown',e=>{
    const trigger=e.target.closest('.fn-trigger');
    if(e.key==='Escape'&&open()){
      e.preventDefault();e.stopPropagation();
      if(panel){const last=panel;expand(null);last.focus({preventScroll:true})}
      else close(true);
    }else if(e.key==='ArrowDown'&&(trigger||e.target===tab)){
      e.preventDefault();reveal();
      if(trigger){expand(trigger);trigger.nextElementSibling.querySelector('a').focus()}
      else nav.querySelector('a').focus();
    }
  });
  for(const button of nav.querySelectorAll('.fn-trigger')){
    button.addEventListener('click',()=>expand(button===panel?null:button));
    // Some mobile browsers drop the click when a tap immediately follows a swipe.
    button.addEventListener('touchend',e=>{
      if(!gesture||!e.cancelable||e.touches.length||!mobile.matches)return;
      const point=e.changedTouches[0];
      if(Math.hypot(point.clientX-gesture.x,point.clientY-gesture.y)>7)return;
      e.preventDefault();
      button.focus({preventScroll:true});
      button.click();
    },{passive:false});
  }
  for(const [button,dir] of [[prev,-1],[next,1]]){
    button.addEventListener('click',()=>{
      expand(null);
      nav.scrollBy({left:dir*Math.max(120,nav.clientWidth-75),behavior:reduced.matches?'instant':'smooth'});
    });
  }
  nav.addEventListener('scroll',()=>{
    arrows();
    if(panel&&mobile.matches){
      const r=panel.getBoundingClientRect(),view=nav.getBoundingClientRect();
      if(r.right<=view.left||r.left>=view.right)expand(null);
    }
  },{passive:true});
  head.addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(!link)return;
    if(link.hasAttribute('data-parent-sale')&&!window.confirm('保護者の方へ\nLINE STOREで販売している有料スタンプです。販売サイトを開きますか？')){
      e.preventDefault();
      return;
    }
    const id=link.dataset.booth;
    if(park&&id&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey){
      if(id==='park'||id==='characters'||id==='gacha'){
        e.preventDefault();
        close(true);
        if(id==='park'){
          park.focus({preventScroll:true});
          park.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});
        }else openInternal(id);
        return;
      }
      // The same eligible booths, same once-per-day rewards as the map.
      link.href=freshPlaceUrl({id,url:link.href});
      saveVisit({id,url:link.href});
    }
    close();
  });
  document.addEventListener('pointerdown',e=>{
    if(open()&&!head.contains(e.target))close();
  },{passive:true,capture:true});
  document.addEventListener('focusin',e=>{
    if(!open())return;
    if(!head.contains(e.target))close();
    else if(panel&&!panel.parentElement.contains(e.target))expand(null);
  });
  // On desktop the map scrolls within #park; the other pages scroll in the window.
  document.addEventListener('pointermove',e=>{
    if(mobile.matches||e.pointerType!=='mouse'||e.buttons||head.hidden)return;
    if(e.clientY<=8){reveal();return}
    if(open()&&!head.contains(e.target)&&!hideTimer)autoHide(280);
  },{passive:true});
  head.addEventListener('pointerenter',()=>{clearTimeout(hideTimer);hideTimer=0});
  head.addEventListener('pointerleave',()=>{if(!mobile.matches)autoHide(280)});
  const scrollY=()=>Math.max(0,park?park.scrollTop:window.scrollY);
  let lastY=scrollY(),distance=0;
  (park||window).addEventListener('scroll',()=>{
    const y=scrollY(),delta=y-lastY;lastY=y;
    if(!delta||mobile.matches||head.hidden)return;
    if(delta>0){distance=0;close();return}
    distance-=delta;
    if(distance>=38||y===0){
      distance=0;reveal();autoHide(2400);
    }
  },{passive:true});
  // Only a one-finger swipe starting at the bottom edge can open the mobile bar.
  // The map's drag/pinch handlers keep ownership of all other gestures.
  document.addEventListener('touchstart',e=>{
    gesture=null;
    if(!mobile.matches||head.hidden||e.touches.length!==1)return;
    const p=e.touches[0],inMenu=head.contains(e.target);
    if(!inMenu&&(p.clientY<innerHeight-Math.min(84,innerHeight*.13)||
      e.target.closest('input,select,textarea,[contenteditable],.ft-scene-window[data-zoomed]')))return;
    if(e.target.closest('.fn-sub'))return;
    gesture={x:p.clientX,y:p.clientY,inMenu,handle:tab.contains(e.target),wasOpen:open()};
  },{capture:true,passive:true});
  document.addEventListener('touchcancel',()=>{gesture=null},{capture:true,passive:true});
  function finishSwipe(e){
    const g=gesture;gesture=null;
    if(!g||e.touches.length||head.hidden)return;
    const p=e.changedTouches[0],dy=p.clientY-g.y,dx=p.clientX-g.x;
    if(Math.abs(dy)<24||Math.abs(dy)<Math.abs(dx)*1.3)return;
    if(dy<0&&!g.wasOpen)reveal();
    else if(dy>0&&g.inMenu&&g.wasOpen)close();
    else return;
    // Cancel only a completed handle swipe. A subsequent tap stays responsive.
    if(g.handle&&e.cancelable)e.preventDefault();
  }
  tab.addEventListener('touchend',finishSwipe,{passive:false});
  document.addEventListener('touchend',finishSwipe,{passive:true});
  mobile.addEventListener('change',()=>{gesture=null;close();loadLogo()});
  window.addEventListener('resize',fitBar,{passive:true});
  window.addEventListener('pageshow',()=>{lastY=scrollY();distance=0;close();sync()});
})();
