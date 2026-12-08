import "./style.css";
import "./mobile.css";
const defaultServices = [
  { id: 'xs', category: 'Покрытие', name: 'Покрытие XS', detail: 'Без длины', price: 2500, note: 'Цвет, форма и настроение — выбираем вместе.' },
  { id: 's', category: 'Наращивание / коррекция', name: 'S', detail: 'До 3 длины', price: 3000, note: 'Аккуратная длина для тех, кому хочется чуть больше.' },
  { id: 'm-l', category: 'Наращивание / коррекция', name: 'M–L', detail: 'От 4 до 6 длины', price: 3500, note: 'Уже заметно. Уже характер. Уже не просто нюд.' },
  { id: 'xl', category: 'Наращивание / коррекция', name: 'XL', detail: 'От 7 длины', price: 4000, note: 'Длина, которая входит в комнату раньше тебя.' },
  { id: 'one-hand', category: 'Дополнительно', name: 'Наращивание 1 руки', detail: 'Доплата к услуге', price: 200, note: 'Стоимость указана за одну руку.' },
  { id: 'claws', category: 'Дополнительно', name: 'Наращивание «когти»', detail: 'Доплата к услуге', price: 1000, note: 'Для тех самых когтей. Обсудим форму и длину заранее.' },
  { id: 'removal', category: 'Снятие', name: 'Полное снятие покрытия', detail: 'Без маникюра', price: 700, note: 'Снятие материала без последующего маникюра.' },
  { id: 'hygiene', category: 'Маникюр', name: 'Гигиенический маникюр', detail: 'Без покрытия', price: 1500, note: 'Чистая база и ухоженная форма без лишнего.' },
  { id: 'removal-mani', category: 'Маникюр', name: 'Полное снятие + маникюр', detail: 'Снятие и гигиена', price: 2000, note: 'Снять старое и привести ногти в порядок.' },
  { id: 'repair', category: 'Дополнительно', name: 'Ремонт 1 ногтя', detail: 'За один ноготь', price: 200, note: 'Локальный ремонт одного ногтя.' }
];
const categories = ['Все', ...new Set(defaultServices.map(s => s.category))];
const money = n => new Intl.NumberFormat('ru-RU').format(n) + ' ₽';
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
let services = read('mllemlf-services', defaultServices);
let activeCategory = 'Все';
let selectedService = services[0].id;
let activeFaq = 0;

const app = document.querySelector('#app');
const nav = `<header class="topbar"><a class="wordmark" href="#top" aria-label="mllemlf nails — наверх">mllemlf<span>®</span></a><nav><a href="#services">Прайс</a><a href="#works">Работы</a><a href="#about">Обо мне</a><a href="#faq">FAQ</a></nav><a class="top-cta" href="#booking">ЗАПИСАТЬСЯ <span>↗</span></a><button class="menu-toggle" aria-label="Открыть меню">☰</button></header>`;

function hero() { return `<section class="hero" id="top"><div class="hero-noise"></div><div class="hero-orbit orbit-a"></div><div class="hero-orbit orbit-b"></div><div class="hero-stamp">IZHEVSK<br>NAIL CULTURE<br>2026</div><div class="hero-copy"><p class="eyebrow">INDEPENDENT NAIL ARTIST / ИЖЕВСК</p><h1>NOT<br><em>YOUR</em><br>NUDE.</h1><p class="hero-sub">mllemlf nails —<br>тру инфлюенс треш нэил дезигнер <span>🪱</span></p><a class="round-link" href="#services" aria-label="К услугам">↓</a></div><div class="hero-side">NO BASIC<br>NO BORING<br>JUST NAILS.</div><div class="hero-bottom"><span>ПУШКИНСКАЯ 185 / ИЖЕВСК</span><span>SCROLL TO EXPLORE ↓</span></div><div class="hero-asterisk">✳</div></section>`; }
const wheelLabels = {
  xs: 'XS', s: 'S', 'm-l': 'M–L', xl: 'XL', 'one-hand': '1 рука',
  claws: 'Когти', removal: 'Снятие', hygiene: 'Маникюр',
  'removal-mani': 'Снятие + маникюр', repair: 'Ремонт'
};
function serviceSection() {
  const filtered = services.filter(s => activeCategory === 'Все' || s.category === activeCategory);
  if (!filtered.some(s => s.id === selectedService)) selectedService = filtered[0]?.id;
  const selectedIndex = Math.max(0, filtered.findIndex(s => s.id === selectedService));
  const chosen = filtered[selectedIndex] || services[0];
  const angle = filtered.length > 1 ? -(selectedIndex * 360 / filtered.length) : 0;
  const ticks = Array.from({length:72}, (_,i) => `<span class="wheel-tick ${i % 3 === 0 ? 'long' : ''}" style="--tick-angle:${i*5}deg"></span>`).join('');
  const options = filtered.map((service,i) => {
    const offset = i - selectedIndex;
    const hidden = Math.abs(offset) > 2;
    return `<button id="wheel-option-${service.id}" class="wheel-option ${i === selectedIndex ? 'active' : ''}" type="button" role="option" aria-selected="${i === selectedIndex}" aria-hidden="${hidden}" tabindex="-1" data-wheel-option="${service.id}" style="--option-x:${-Math.abs(offset)*28}px;--option-y:${offset*92}px;--option-rotate:${offset*4}deg;--option-opacity:${Math.abs(offset) > 2 ? 0 : Math.abs(offset) === 2 ? .38 : 1};visibility:${hidden?'hidden':'visible'}"><span class="wheel-option-index">${String(i+1).padStart(2,'0')}</span><span class="wheel-option-name">${wheelLabels[service.id] || service.name}</span>${i === selectedIndex ? '<span class="wheel-option-arrow" aria-hidden="true">↗</span>' : ''}</button>`;
  }).join('');
  return `<section class="section services-section" id="services"><div class="section-kicker"><span>01 / MENU</span><span>УСЛУГИ И ЦЕНЫ</span></div><div class="section-heading-row"><h2>YOUR NAILS.<br><i>YOUR RULES.</i></h2><p>Прайс без загадок.<br>Выбирай услугу, а детали<br>обсудим перед записью.</p></div><div class="service-layout"><div class="service-browser"><div class="category-list" role="tablist" aria-label="Категории услуг">${categories.map((c,i) => {const count=c==='Все'?services.length:services.filter(s=>s.category===c).length;return `<button class="category-chip ${c === activeCategory ? 'active' : ''}" data-category="${c}" role="tab" aria-selected="${c === activeCategory}" tabindex="${c===activeCategory?0:-1}"><span class="category-number">${String(i+1).padStart(2,'0')}</span>${c}<sup>${count}</sup></button>`;}).join('')}</div><div class="wheel-stage" role="region" aria-label="Выбор услуги"><div class="wheel-circle" aria-hidden="true"><div class="wheel-dial" style="--dial-rotation:${angle}deg"><div class="wheel-ring wheel-ring-outer"></div><div class="wheel-ring wheel-ring-inner"></div>${ticks}</div></div><span class="wheel-pointer" aria-hidden="true"></span><div class="wheel-options" id="wheel-list" role="listbox" aria-label="Услуги" aria-activedescendant="wheel-option-${chosen.id}" tabindex="0">${options}</div><div class="wheel-controls"><div class="wheel-stepper"><button type="button" data-wheel-step="-1" aria-label="Предыдущая услуга" ${selectedIndex===0?'disabled':''}>↑</button><button type="button" data-wheel-step="1" aria-label="Следующая услуга" ${selectedIndex===filtered.length-1?'disabled':''}>↓</button><span>${String(selectedIndex+1).padStart(2,'0')} <i>/</i> ${String(filtered.length).padStart(2,'0')}</span></div><p class="service-hint">↳ ${filtered.length===1?'Одна услуга в этой категории':'Прокрутите, чтобы выбрать услугу'}</p></div></div></div><aside class="service-feature" aria-live="polite" aria-atomic="true"><div class="feature-top"><span>SELECTED SERVICE</span><span>ML / ${String(services.findIndex(s=>s.id===chosen.id)+1).padStart(2,'0')}</span></div><div class="feature-art"><div class="fake-nail nail-one"></div><div class="fake-nail nail-two"></div><div class="fake-nail nail-three"></div><div class="feature-scribble">NAIL<br>FREAK</div><span class="feature-star">✳</span></div><div class="feature-info"><div><span class="feature-category">${chosen.category} · ${chosen.detail}</span><h3>${chosen.name}</h3><p>${chosen.note}</p></div><div class="feature-price">${money(chosen.price)}</div></div><a class="text-link" href="#booking" data-book-service="${chosen.id}">ЗАПИСАТЬСЯ НА ЭТО <span>↗</span></a></aside></div><p class="price-note">* Дополнительные услуги и доплаты согласовываются заранее. Финальную стоимость уточняем до начала работы.</p></section>`;
}
function about() { return `<section class="about-section" id="about"><div class="about-top"><span>02 / WHO IS THAT GIRL?</span><span>MLLEMLF NAILS</span></div><div class="about-grid"><div><p class="eyebrow">НЕ САЛОН. НЕ КОНВЕЙЕР.</p><h2>HANDMADE<br><i>ATTITUDE.</i></h2><div class="about-quote">«Ногти — это аксессуар,<br>который ты носишь каждый день.<br>Так пусть он будет <u>твоим</u>.»</div></div><div class="about-text"><p class="about-big">Делаю ногти для тех, кому тесно в слове «аккуратно».</p><p>Люблю сложные формы, странные идеи, выразительные детали и дизайн, который не пытается понравиться всем. Но главное — чтобы тебе самой было комфортно с результатом.</p><p>Приходи с референсом, с хаотичной папкой сохранёнок или просто с фразой «хочу что-нибудь». Разберёмся.</p><div class="about-sign">mllemlf <span>✳</span></div></div></div><div class="about-bottom"><span>GOOD NAILS. BAD INFLUENCE.</span><span>ИЖЕВСК · ПУШКИНСКАЯ 185</span></div></section>`; }
function works() {
  return `<section class="section works-section" id="works">
    <div class="section-kicker">
      <span>03 / VISUAL DIARY</span>
      <span>SELECTED WORKS</span>
    </div>
    <div class="section-heading-row">
      <h2>REAL WORKS.<br><i>NO PLACEHOLDERS.</i></h2>
      <p>Никаких стоков и выдуманных примеров.<br>
      Только реальные работы мастера.</p>
    </div>
    <div class="works-teaser">
      <span class="works-teaser-index">ML / 001 — PORTFOLIO</span>
      <div class="works-teaser-title">THE<br><i>NAIL</i><br>ARCHIVE.</div>
      <span class="works-teaser-note">ФОТОГРАФИИ РАБОТ ПОЯВЯТСЯ ЗДЕСЬ</span>
      <div class="works-teaser-circle"></div>
    </div>
  </section>`;
}
function booking() { return `<section class="booking-section" id="booking"><div class="booking-left"><div class="section-kicker"><span>04 / LET'S DO THIS</span><span>BOOKING</span></div><h2>LET'S<br><i>GET WEIRD.</i></h2><p>Оставь контакты и напиши, что хочешь сделать. Я отвечу, уточним детали и найдём время.</p><div class="booking-address">ИЖЕВСК<br><b>ПУШКИНСКАЯ, 185</b></div></div><form class="booking-form" id="booking-form"><label>КАК ТЕБЯ ЗОВУТ?<input name="name" placeholder="Имя" required minlength="2" maxlength="80"></label><label>ТВОЙ TELEGRAM / ТЕЛЕФОН<input name="contact" placeholder="@username или +7..." required maxlength="80"></label><label>ЧТО ХОЧЕШЬ?<select name="service"><option value="">Пока не знаю / нужна консультация</option>${services.map(s => `<option value="${s.id}">${s.name} — ${money(s.price)}</option>`).join('')}</select></label><label>ПАРА СЛОВ О ДИЗАЙНЕ<textarea name="message" placeholder="Референс, длина, вайб, всё что важно..."></textarea></label><label class="consent"><input type="checkbox" required><span>Согласна на обработку данных для связи по заявке.</span></label><button class="submit-button" type="submit">ОТПРАВИТЬ ЗАЯВКУ <span>↗</span></button><p class="form-status" aria-live="polite">Нажимая кнопку, ты отправляешь запрос на связь, а не бронируешь время автоматически.</p></form></section>`; }
function faq() { const items = [ ['Сколько по времени занимает маникюр?', 'Время зависит от длины, состояния ногтей и сложности дизайна. Когда обсудим идею, сориентирую по времени.'], ['Можно прийти со своим дизайном?', 'Да. Присылай референсы заранее — обсудим, что можно повторить, адаптировать или сделать ещё интереснее.'], ['Что входит в стоимость?', 'Стоимость зависит от выбранной услуги. Доплаты за «когти», наращивание одной руки и ремонт указаны отдельно в прайсе.'], ['Где ты находишься?', 'Ижевск, Пушкинская, 185. Детали визита подтверждаем в переписке.'], ['Как записаться?', 'Заполни форму на сайте, оставь удобный контакт и коротко опиши пожелания. Я свяжусь с тобой для уточнения деталей.'] ]; return `<section class="section faq-section" id="faq"><div class="section-kicker"><span>05 / GOOD TO KNOW</span><span>FAQ</span></div><div class="faq-grid"><div><h2>QUESTIONS?<br><i>OBVIOUSLY.</i></h2><p>Всё, что обычно хочется узнать до записи.</p></div><div class="faq-list">${items.map(([q,a],i)=>`<div class="faq-item ${i===activeFaq?'open':''}"><button data-faq="${i}" aria-expanded="${i===activeFaq}"><span>0${i+1}</span><b>${q}</b><i>${i===activeFaq?'−':'+'}</i></button><div class="faq-answer" ${i===activeFaq?'':'hidden'}>${a}</div></div>`).join('')}</div></div></section>`; }
function footer() { return `<footer class="footer"><a class="wordmark" href="#top">mllemlf<span>®</span></a><p>TRU INFLUENCE<br>TRASH NAIL DESIGNER 🪱</p><a href="#top">BACK TO TOP ↑</a><small>© 2026 MLLEMLF NAILS · ИЖЕВСК</small></footer>`; }
function render() { if (location.pathname.startsWith('/admin')) { renderAdmin(); return; } app.innerHTML = `${nav}<main>${hero()}${serviceSection()}${about()}${works()}${booking()}${faq()}</main>${footer()}`; bindPublic(); }
function bindPublic() {
 const focusWheel = () => document.querySelector('#wheel-list')?.focus({preventScroll:true});
 const selectWheelIndex = (nextIndex) => {
  const filtered = services.filter(s => activeCategory === 'Все' || s.category === activeCategory);
  if (nextIndex < 0 || nextIndex >= filtered.length) return;
  selectedService = filtered[nextIndex].id;
  render();
  focusWheel();
 };
 document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.category;wheelAccumulatedDelta=0;const f=services.filter(s=>activeCategory==='Все'||s.category===activeCategory);selectedService=f[0]?.id;render();document.querySelector('#services').scrollIntoView({behavior:'smooth'});focusWheel();}));
 document.querySelector('.category-list')?.addEventListener('keydown',e=>{const tabs=[...document.querySelectorAll('[data-category]')];const index=tabs.findIndex(t=>t.dataset.category===activeCategory);let next=null;if(e.key==='ArrowRight')next=(index+1)%tabs.length;else if(e.key==='ArrowLeft')next=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;if(next!==null){e.preventDefault();tabs[next].click();document.querySelector(`[data-category=\"${CSS.escape(tabs[next].dataset.category)}\"]`)?.focus({preventScroll:true});}});
 document.querySelectorAll('[data-wheel-option]').forEach((b,i)=>b.addEventListener('click',()=>{if(Date.now() < suppressWheelClickUntil)return;selectWheelIndex(i);}));
 document.querySelectorAll('[data-wheel-step]').forEach(b=>b.addEventListener('click',()=>{const filtered=services.filter(s=>activeCategory==='Все'||s.category===activeCategory);const index=filtered.findIndex(s=>s.id===selectedService);selectWheelIndex(index+Number(b.dataset.wheelStep));}));
 const wheelList=document.querySelector('#wheel-list');
 wheelList?.addEventListener('keydown',e=>{const filtered=services.filter(s=>activeCategory==='Все'||s.category===activeCategory);const index=filtered.findIndex(s=>s.id===selectedService);let next=null;if(e.key==='ArrowDown')next=index+1;else if(e.key==='ArrowUp')next=index-1;else if(e.key==='Home')next=0;else if(e.key==='End')next=filtered.length-1;if(next!==null){e.preventDefault();selectWheelIndex(next);}});
 const stage=document.querySelector('.wheel-stage');
 let pointerStart=null;
 stage?.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const filtered=services.filter(s=>activeCategory==='Все'||s.category===activeCategory);const index=filtered.findIndex(s=>s.id===selectedService);const direction=Math.sign(e.deltaY);if((direction>0&&index>=filtered.length-1)||(direction<0&&index<=0))return;e.preventDefault();if(Date.now()<wheelCooldownUntil)return;wheelAccumulatedDelta+=e.deltaY;if(Math.abs(wheelAccumulatedDelta)>36){const step=wheelAccumulatedDelta>0?1:-1;wheelAccumulatedDelta=0;wheelCooldownUntil=Date.now()+320;selectWheelIndex(index+step);}},{passive:false});
 stage?.addEventListener('pointerdown',e=>{if(e.target.closest('.wheel-stepper'))return;pointerStart={x:e.clientX,y:e.clientY};});
 stage?.addEventListener('pointerup',e=>{if(!pointerStart)return;const dx=e.clientX-pointerStart.x,dy=e.clientY-pointerStart.y;pointerStart=null;if(Math.abs(dy)>32&&Math.abs(dy)>Math.abs(dx)){suppressWheelClickUntil=Date.now()+450;const filtered=services.filter(s=>activeCategory==='Все'||s.category===activeCategory);const index=filtered.findIndex(s=>s.id===selectedService);selectWheelIndex(index+(dy<0?1:-1));}});
 stage?.addEventListener('pointercancel',()=>{pointerStart=null;});
 document.querySelectorAll('[data-faq]').forEach(b=>b.addEventListener('click',()=>{activeFaq=activeFaq===Number(b.dataset.faq)?-1:Number(b.dataset.faq);render();document.querySelector('#faq').scrollIntoView({behavior:'smooth'});}));
 document.querySelector('.menu-toggle')?.addEventListener('click',()=>document.querySelector('.topbar').classList.toggle('menu-open'));
 document.querySelectorAll('[data-book-service]').forEach(a=>a.addEventListener('click',()=>{const select=document.querySelector('#booking-form select[name="service"]');if(select)select.value=a.dataset.bookService;}));
 document.querySelector('#booking-form')?.addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const fd=new FormData(form);const request={id:crypto.randomUUID(),name:fd.get('name'),contact:fd.get('contact'),service:fd.get('service'),message:fd.get('message'),createdAt:new Date().toISOString()};const requests=read('mllemlf-requests',[]);requests.unshift(request);localStorage.setItem('mllemlf-requests',JSON.stringify(requests));form.reset();form.querySelector('.form-status').textContent='Заявка сохранена в этом браузере. Чтобы получать реальные заявки, подключим Telegram или backend.';form.querySelector('.form-status').classList.add('success');});
}
let suppressWheelClickUntil=0;
let wheelAccumulatedDelta=0;
let wheelCooldownUntil=0;
function renderAdmin() { const requests=read('mllemlf-requests',[]); app.innerHTML=`<div class="admin-shell"><aside class="admin-side"><a class="wordmark" href="/">mllemlf<span>®</span></a><p>LOCAL CONTROL ROOM</p><a href="/">↖ Открыть сайт</a><span>Демо-админка<br>данные хранятся в этом браузере</span></aside><main class="admin-main"><div class="section-kicker"><span>MLLEMLF / ADMIN</span><a href="/">← НА САЙТ</a></div><h1>CONTROL<br><i>ROOM.</i></h1><div class="admin-tabs"><button class="active" data-admin-tab="prices">ЦЕНЫ</button><button data-admin-tab="requests">ЗАЯВКИ (${requests.length})</button></div><div id="admin-content">${adminPrices()}</div></main></div>`;
 document.querySelectorAll('[data-admin-tab]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-admin-tab]').forEach(x=>x.classList.toggle('active',x===b)); document.querySelector('#admin-content').innerHTML=b.dataset.adminTab==='prices'?adminPrices():adminRequests(); bindAdmin();})); bindAdmin(); }
function adminPrices(){return `<h2>ПРАЙС / EDIT VALUES</h2><p class="admin-help">Измени цену и нажми сохранить. Изменения отразятся на публичной странице в этом браузере.</p><div class="admin-price-list">${services.map(s=>`<div class="admin-price-row"><div><b>${s.name}</b><small>${s.category} · ${s.detail}</small></div><input type="number" min="0" max="10000000" step="50" value="${s.price}" data-price="${s.id}"><button data-save-price="${s.id}">SAVE ↗</button></div>`).join('')}</div>`;}
function adminRequests(){const req=read('mllemlf-requests',[]);return `<h2>INBOX / ${req.length} REQUESTS</h2><p class="admin-help">Заявки из формы этого браузера. Они не отправляются мастеру автоматически.</p>${req.length?req.map(r=>`<article class="admin-request"><b>${r.name}</b><span>${r.contact}</span><small>${new Date(r.createdAt).toLocaleString('ru-RU')}</small><p>${services.find(s=>s.id===r.service)?.name||'Нужна консультация'}${r.message?' · '+r.message:''}</p></article>`).join(''):'<p class="empty-state">ПОКА ПУСТО. И ЭТО ТОЖЕ СОСТОЯНИЕ.</p>'}`;}
function bindAdmin(){document.querySelectorAll('[data-save-price]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.savePrice;const input=document.querySelector(`[data-price="${id}"]`);const val=Number(input.value);if(!Number.isInteger(val)||val<0||val>10000000){input.focus();return;}services=services.map(s=>s.id===id?{...s,price:val}:s);localStorage.setItem('mllemlf-services',JSON.stringify(services));b.textContent='SAVED ✓';setTimeout(()=>{if(b.isConnected)b.textContent='SAVE ↗';},1200);}));}
window.addEventListener('storage',e=>{if(e.key==='mllemlf-services'){services=read('mllemlf-services',defaultServices);if(!location.pathname.startsWith('/admin'))render();}});
render();
