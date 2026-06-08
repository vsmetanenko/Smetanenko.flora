var e=(e,t)=>()=>(e&&(t=e(e=0)),t),t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=e((()=>{}));t((()=>{n();var e=8,t=document.querySelector(`.mobile-menu-wrapper`),r=document.querySelector(`.open-mobile-menu-btn`),i=document.querySelector(`.close-mobile-menu-btn`),a=document.querySelectorAll(`.mobile-menu-href-js`),o=document.querySelectorAll(`.header-button`),s=document.querySelector(`.to-top`),c=document.getElementById(`bouquet-modal-backdrop`),l=document.getElementById(`bouquet-modal-close`),u=document.getElementById(`order-modal-backdrop`),d=document.getElementById(`order-modal-close`),f=document.getElementById(`modal-bouquet-content`),p=document.getElementById(`order-form`),m=document.getElementById(`bouquets-list`),h=document.getElementById(`load-more-btn`),g=document.getElementById(`bouquets-empty`),_=document.querySelectorAll(`.filter-btn`),v={bouquetsPage:1,bouquetsCategory:`all`,allFlowers:[],favorites:[]};window.addEventListener(`scroll`,()=>{window.scrollY>100?s.classList.add(`is-active`):s.classList.remove(`is-active`)}),s.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:`smooth`})}),o.forEach(e=>{e.addEventListener(`click`,()=>{t.classList.remove(`is-open`),document.body.style.overflow=`visible`})}),i.addEventListener(`click`,()=>{t.classList.remove(`is-open`),document.body.style.overflow=`visible`}),a.forEach(e=>{e.addEventListener(`click`,()=>{t.classList.remove(`is-open`),document.body.style.overflow=`visible`})}),r.addEventListener(`click`,()=>{t.classList.add(`is-open`),document.body.style.overflow=`hidden`}),window.addEventListener(`resize`,()=>{window.innerWidth>=1440&&t.classList.remove(`is-open`)});function y(e){e.classList.add(`is-open`),document.body.style.overflow=`hidden`}function b(e){e.classList.remove(`is-open`),document.body.style.overflow=`visible`}l.addEventListener(`click`,()=>b(c)),c.addEventListener(`click`,e=>{e.target===c&&b(c)}),d.addEventListener(`click`,()=>b(u)),u.addEventListener(`click`,e=>{e.target===u&&b(u)}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(b(c),b(u))});function x(e){f.innerHTML=`
    <img src="${e.img}" alt="${e.title}" class="modal-bouquet-img" />
    <div class="modal-bouquet-info">
      <h3 class="modal-bouquet-title">${e.title}</h3>
      <p class="modal-bouquet-price">$${e.price}</p>
      <p class="modal-bouquet-desc">${e.desc}</p>
      <div class="modal-bouquet-actions">
        <button class="button animated-button modal-buy-btn" type="button" id="modal-buy-btn">Buy now</button>
        <span class="modal-quantity">1</span>
      </div>
    </div>
  `,document.getElementById(`modal-buy-btn`).addEventListener(`click`,()=>{b(c),y(u)})}async function S(){let e=await fetch(`./db.json`);if(!e.ok)throw Error(`Failed to load db.json`);return e.json()}function C(){let e=v.favorites.map(e=>v.allFlowers.find(t=>t.id===e)).filter(Boolean).slice(0,10),t=document.getElementById(`top-selling-list`);t.innerHTML=``,e.forEach(e=>{t.insertAdjacentHTML(`beforeend`,`
      <li class="gallery-item" data-id="${e.id}">
        <img
          src="${e.img}"
          alt="${e.title}"
          class="image"
          loading="lazy"
        />
        <div class="text">
          <h3 class="flower-title">${e.title}</h3>
          <p class="flower-text">${e.desc}</p>
          <p class="price">$${e.price}</p>
        </div>
      </li>
    `)});let n=document.getElementById(`top-selling-dots`);n.innerHTML=``,e.forEach((e,t)=>{n.insertAdjacentHTML(`beforeend`,`<span class="dot${t===0?` active`:``}"></span>`)}),w(e)}function w(e){let t=document.getElementById(`top-selling-list`),n=document.getElementById(`top-selling-dots`),r=document.getElementById(`top-prev-btn`),i=document.getElementById(`top-next-btn`),a=0;function o(){return window.innerWidth>=1440?3:window.innerWidth>=768?2:1}function s(r){a=(r%e.length+e.length)%e.length;let i=t.querySelectorAll(`.gallery-item`),s=o();i.forEach((t,n)=>{t.className=`gallery-item`;let r=(n-a+e.length)%e.length;r===0?t.style.display=``:r===1&&s>=2?(t.classList.add(`tablet`),t.style.display=``):r===2&&s>=3?(t.classList.add(`desktop`),t.style.display=``):t.style.display=`none`}),n.querySelectorAll(`.dot`).forEach((e,t)=>e.classList.toggle(`active`,t===a))}r.addEventListener(`click`,()=>s(a-1)),i.addEventListener(`click`,()=>s(a+1)),t.addEventListener(`click`,t=>{let n=t.target.closest(`.gallery-item`);if(!n)return;let r=Number(n.dataset.id),i=e.find(e=>e.id===r);i&&(x(i),y(c))}),s(0),window.addEventListener(`resize`,()=>s(a))}function T(t=!1){t&&(v.bouquetsPage=1,m.innerHTML=``);let n=v.allFlowers;v.bouquetsCategory!==`all`&&(n=n.filter(e=>e.category===v.bouquetsCategory));let r=n.length,i=(v.bouquetsPage-1)*e,a=n.slice(i,i+e),o=a.map(e=>`
      <li class="list-item" data-id="${e.id}">
        <img
          src="${e.img}"
          alt="${e.title}"
          class="flower image"
          loading="lazy"
        />
        <div class="text">
          <h3 class="flower-title">${e.title}</h3>
          <p class="flower-text">${e.desc}</p>
          <p class="price">$${e.price}</p>
        </div>
      </li>
    `).join(``);m.insertAdjacentHTML(`beforeend`,o);let s=v.bouquetsPage*e;a.length===0&&v.bouquetsPage===1?(g.style.display=`block`,h.style.display=`none`):(g.style.display=`none`,h.style.display=s>=r?`none`:``)}h.addEventListener(`click`,()=>{v.bouquetsPage+=1,T(!1)}),_.forEach(e=>{e.addEventListener(`click`,()=>{_.forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),v.bouquetsCategory=e.dataset.category,T(!0)})}),m.addEventListener(`click`,e=>{let t=e.target.closest(`.list-item`);if(!t)return;let n=Number(t.dataset.id),r=v.allFlowers.find(e=>e.id===n);r&&(x(r),y(c))});function E(e){let t=document.getElementById(`reviews-list`);t.innerHTML=``,e.forEach(e=>{t.insertAdjacentHTML(`beforeend`,`
      <li class="reviews-item">
        <p class="text">${e.text}</p>
        <p class="author">${e.author}</p>
      </li>
    `)}),D(e)}function D(e){let t=document.getElementById(`reviews-list`),n=document.getElementById(`reviews-prev-btn`),r=document.getElementById(`reviews-next-btn`),i=0;function a(){return window.innerWidth>=1440?3:window.innerWidth>=768?2:1}function o(n){let r=a(),o=Math.max(0,e.length-r);i=Math.max(0,Math.min(n,o)),t.querySelectorAll(`.reviews-item`).forEach((e,t)=>{e.className=`reviews-item`,t>=i&&t<i+r?(t===i+1&&r>=2&&e.classList.add(`tablet`),t===i+2&&r>=3&&e.classList.add(`desktop`),e.style.display=``):e.style.display=`none`})}n.addEventListener(`click`,()=>o(i-1)),r.addEventListener(`click`,()=>o(i+1)),o(0),window.addEventListener(`resize`,()=>o(i))}p.addEventListener(`submit`,e=>{e.preventDefault(),b(u),p.reset()});async function O(){try{let e=await S();v.allFlowers=e.flowers,v.favorites=e.favorites,C(),T(!0),E(e.reviews)}catch(e){console.error(`Error loading data:`,e)}}O()}))();
//# sourceMappingURL=index-CSnay_Fu.js.map