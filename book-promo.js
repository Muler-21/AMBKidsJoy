/* AMBKidsJoy — "Fidel Fun!" books card, shown above the author card on every page.
   Loaded by author.js (or directly). Bilingual: follows <html lang="am|en">.
   Edit the LINKS below when a new store link goes live. */
(function(){
if (window.__ambBookPromo) return; window.__ambBookPromo = true;
const ME=(document.currentScript&&document.currentScript.src)||'';
const BASE=ME?ME.replace(/book-promo\.js.*$/,''):'/AMBKidsJoy/';
const IMG=BASE+'books/fidel-fun/img/';
const PAGE=BASE+'books/fidel-fun/';          // all books, free samples and every way to buy
const LINKS={
  amazon1: BASE+'buy/',                         // Book 1 paperback: opens the visitor's own Amazon store
  amazon2: '',                                  // Book 2 paperback: paste its Amazon link when it is live
  pdf1:   'https://payhip.com/b/WT3tJ',         // Book 1 PDF  $8.99
  pdf2:   'https://payhip.com/b/q0Sxv',         // Book 2 PDF  $8.99
  bundle: 'https://payhip.com/b/SXONh'          // Books 1 & 2 PDF bundle  $14.99
};
const T={
 k:{en:'Books by AMBKidsJoy',am:'የAMBKidsJoy መጻሕፍት'},
 t:'Fidel Fun! · ፊደል በደስታ',
 d:{en:'Amharic–English workbooks for children aged 4–8. Book 1: all 34 letters and their 7 sounds. Book 2: 100 first words with games and flashcards. Full colour.',
    am:'ከ4–8 ዓመት ለሆኑ ልጆች የአማርኛ–እንግሊዝኛ መለማመጃ መጻሕፍት። መጽሐፍ 1፡ 34ቱ ፊደላት ከ7 ድምፆቻቸው ጋር። መጽሐፍ 2፡ የመጀመሪያ 100 ቃላት በጨዋታዎችና በካርዶች። ባለቀለም።'},
 a1:{en:'Book 1 paperback',am:'መጽሐፍ 1 (ወረቀት)'},
 a2:{en:'Book 2 paperback',am:'መጽሐፍ 2 (ወረቀት)'},
 bu:{en:'PDF bundle 1 + 2',am:'PDF ሁለቱም'},
 p1:{en:'Book 1 PDF',am:'መጽሐፍ 1 PDF'},
 p2:{en:'Book 2 PDF',am:'መጽሐፍ 2 PDF'},
 free:{en:'Free samples',am:'ነጻ ናሙና'},
 scan:{en:'Scan for all books & free samples',am:'ለሁሉም መጻሕፍትና ነጻ ናሙና ይቃኙ'}};
const css=`.amb-book{max-width:1040px;margin:22px auto 0;display:grid;grid-template-columns:auto 1fr auto;gap:18px;align-items:center;padding:16px 18px;border-radius:20px;
background:linear-gradient(135deg,#FFF6D6 0%,#E6F5EC 60%,#E6F0FB 100%);border:2px solid #F4B400;color:var(--ink,#1B2A4A);font-family:var(--body,system-ui,sans-serif);box-sizing:border-box}
.amb-book .cvs{display:flex;gap:6px}
.amb-book .cv{width:86px;height:auto;border-radius:7px;box-shadow:0 6px 16px rgba(0,0,0,.18);display:block}
.amb-book .cv.b{transform:rotate(3deg)} .amb-book .cv.a{transform:rotate(-3deg)}
.amb-book .k{font-size:.78rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#1E8A5B}
.amb-book h2{margin:2px 0 4px;font-family:var(--display,system-ui);font-size:1.3rem;line-height:1.25;color:#D9302B}
.amb-book p{margin:0 0 10px;font-size:.95rem;line-height:1.5}
.amb-book .links{display:flex;flex-wrap:wrap;gap:7px}
.amb-book .links a{display:inline-flex;align-items:center;gap:5px;padding:7px 13px;border-radius:999px;text-decoration:none;font-weight:800;font-size:.88rem;border:2px solid #E0A800;color:#1B2A4A;background:#fff}
.amb-book .links a.az{background:#FF9900;border-color:#FF9900;color:#111}
.amb-book .links a.bu{background:#8E5CC9;border-color:#8E5CC9;color:#fff}
.amb-book .qr{text-align:center;font-size:.75rem;font-weight:700;color:var(--ink-soft,#4F5F7E);max-width:140px}
.amb-book .qr img{width:120px;height:120px;display:block;margin:0 auto 4px;border-radius:10px;background:#fff;padding:4px;border:2px solid #2E9E5B}
@media (max-width:720px){.amb-book{grid-template-columns:auto 1fr}.amb-book .qr{display:none}.amb-book .cv{width:64px}}
@media (max-width:480px){.amb-book{grid-template-columns:1fr;text-align:center}.amb-book .cvs{justify-content:center}.amb-book .links{justify-content:center}}`;
function lang(){return document.documentElement.lang==='en'?'en':'am'}
function tx(o){return typeof o==='string'?o:o[lang()]}
function a(cls,href,label,price,id){
  if(!href) return '';
  const ext=/^https?:/.test(href)&&href.indexOf(BASE)!==0;
  return `<a class="${cls}" href="${href}"${ext||cls==='az'?' target="_blank" rel="noopener"':''} data-goatcounter-click="fidelfun-${id}">${label}${price?' · '+price:''}</a>`;
}
function place(el){
  const au=document.getElementById('amb-author');
  if(au&&au.parentNode){ if(el.nextSibling!==au) au.parentNode.insertBefore(el,au); }
  else if(el.parentNode!==document.body||document.body.lastElementChild!==el){ document.body.appendChild(el); }
}
function render(){
  let el=document.getElementById('amb-book');
  if(!el){el=document.createElement('aside');el.id='amb-book';el.className='amb-book';el.setAttribute('aria-label','Fidel Fun! books');}
  el.innerHTML=`<a class="cvs" href="${PAGE}" aria-hidden="true" tabindex="-1"><img class="cv a" src="${IMG}cover-thumb.jpg" alt="" loading="lazy" width="86" height="111"><img class="cv b" src="${IMG}cover2-thumb.jpg" alt="" loading="lazy" width="86" height="111"></a>
  <div><div class="k">${tx(T.k)}</div><h2>${T.t}</h2><p>${tx(T.d)}</p>
   <div class="links">
    ${a('az',LINKS.amazon1,'🛒 '+tx(T.a1),'$14.99','amazon-book1')}
    ${a('az',LINKS.amazon2,'🛒 '+tx(T.a2),'$14.99','amazon-book2')}
    ${a('bu',LINKS.bundle,'⬇ '+tx(T.bu),'$14.99','pdf-bundle')}
    ${a('',LINKS.pdf1,tx(T.p1),'$8.99','pdf-book1')}
    ${a('',LINKS.pdf2,tx(T.p2),'$8.99','pdf-book2')}
    ${a('',PAGE,'🎁 '+tx(T.free),'','free-samples')}
   </div></div>
  <div class="qr"><img src="${IMG}qr-book-page.svg" alt="QR code: all Fidel Fun! books and free samples" loading="lazy" width="120" height="120">${tx(T.scan)}</div>`;
  place(el);
}
function init(){
  const s=document.createElement('style');s.textContent=css;document.head.appendChild(s);
  render();
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  if(!document.getElementById('amb-author')){ setTimeout(()=>{const el=document.getElementById('amb-book'); if(el) place(el);},0); }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
