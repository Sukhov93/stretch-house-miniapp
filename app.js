const state = {
  promos: [
    {title: "Первая тренировка — бесплатно", desc: "Только для новых клиенток", cta: "Участвовать"},
    {title: "Приведи подругу — 2 тренировки в подарок", desc: "Бонус вам и подруге", cta: "Участвовать"},
    {title: "3 месяца + неделя в подарок", desc: "Летний абонемент", cta: "Купить"}
  ],
  schedule: [
    {day:"Пн", time:"08:00", type:"Стретчинг", coach:"Анна", room:"Зал 1"},
    {day:"Пн", time:"19:00", type:"Йога", coach:"Елена", room:"Зал 2"},
    {day:"Вт", time:"18:00", type:"Фитнес", coach:"Виктория", room:"Зал 1"},
    {day:"Ср", time:"08:30", type:"Стретчинг", coach:"Анна", room:"Зал 1"},
    {day:"Чт", time:"19:00", type:"Пилатес", coach:"Мария", room:"Зал 2"},
    {day:"Сб", time:"10:00", type:"Стретчинг", coach:"Анна", room:"Зал 1"}
  ],
  faq: [
    {q:"Расписание", a:"Расписание занятий по адресу Челнокова, 1 🦋
https://stretch-house.fitbase.io/schedule-fitbase-widget?club=27

Расписание занятий по адресу Клиническая, 77 🦋
https://stretch-house.fitbase.io/schedule-fitbase-widget?club=39

Расписание занятий по адресу Леонова, 47🦋
https://stretch-house.fitbase.io/schedule-fitbase-widget?club=55

Расписание занятий по адресу Батальная 2В🦋
https://stretch-house.fitbase.io/schedule-fitbase-widget?club=71

Расписание занятий по адресу Согласия 15а🦋
https://stretch-house.fitbase.io/schedule-fitbase-widget?club=96."},
    {q:"Можно ли прийти без подготовки?", a:"Да! Есть группы для новичков."},
    {q:"Что взять с собой?", a:"Удобную форму, носки. Коврики есть в студии."},
    {q:"Можно ли заморозить абонемент?", a:"Да, до 14 дней, предупредите администратора."},
    {q:"Есть ли онлайн‑занятия?", a:"Да, 2 раза в неделю по расписанию."}
  ]
};

function qs(sel){ return document.querySelector(sel); }
function qsa(sel){ return [...document.querySelectorAll(sel)]; }

qsa(".tab").forEach(btn => btn.addEventListener("click", () => showTab(btn.dataset.tab)));
qsa("[data-goto]").forEach(el => el.addEventListener("click", () => showTab(el.dataset.goto)));

function showTab(id){
  qsa(".tab").forEach(b=>b.classList.toggle("active", b.dataset.tab===id));
  qsa(".panel").forEach(p=>p.classList.toggle("active", p.id===id));
}

// Promotions
const promoList = qs("#promo-list");
state.promos.forEach(p => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `<h3>${p.title}</h3><p class="subtitle">${p.desc}</p><button class="btn primary">${p.cta}</button>`;
  promoList.appendChild(card);
});

// Schedule
const scheduleList = qs("#schedule-list");
const daySel = qs("#day-filter");
const typeSel = qs("#type-filter");
const coachSel = qs("#coach-filter");

const dayValues = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
dayValues.forEach(d => daySel.append(new Option(d, d)));
[...new Set(state.schedule.map(s=>s.type))].forEach(v => typeSel.append(new Option(v, v)));
[...new Set(state.schedule.map(s=>s.coach))].forEach(v => coachSel.append(new Option(v, v)));

function renderSchedule(){
  scheduleList.innerHTML = "";
  const d = daySel.value, t = typeSel.value, c = coachSel.value;
  state.schedule.filter(s=>(d==="all"||s.day===d)&&(t==="all"||s.type===t)&&(c==="all"||s.coach===c))
    .forEach(s => {
      const row = document.createElement("div");
      row.className = "slot";
      row.innerHTML = `<div><strong>${s.time}</strong><div class="meta">${s.day}</div></div>
                       <div><div>${s.type}</div><div class="meta">${s.coach} · ${s.room}</div></div>
                       <div><button class="btn small primary" data-book='${JSON.stringify(s)}'>Записаться</button></div>`;
      scheduleList.appendChild(row);
    });
}
[daySel,typeSel,coachSel].forEach(sel=>sel.addEventListener("change", renderSchedule));
renderSchedule();

// Booking modal
const bookModal = qs("#book-modal");
document.addEventListener("click", e=>{
  const btn = e.target.closest("[data-book]");
  if(!btn) return;
  const slot = JSON.parse(btn.dataset.book);
  qs("#modal-slot").textContent = `${slot.day}, ${slot.time} — ${slot.type} (${slot.coach})`;
  bookModal.showModal();
});
bookModal.addEventListener("close", ()=>{
  if(bookModal.returnValue !== "cancel"){
    alert("Заявка отправлена! Администратор свяжется с вами.");
  }
});

// Lead magnet
const leadForm = qs("#lead-form");
leadForm.addEventListener("submit", e=>{
  e.preventDefault();
  const name = qs("#lead-name").value.trim();
  const email = qs("#lead-email").value.trim();
  if(!name || !email) return;
  const success = qs("#lead-success");
  const link = qs("#lead-link");
  link.href = "assets/stretch_house_checklists_bundle.pdf";
  success.classList.remove("hidden");
  if (window.Telegram && Telegram.WebApp) {
    Telegram.WebApp.HapticFeedback.notificationOccurred("success");
  }
});

// FAQ
const faqWrap = qs("#faq-list");
state.faq.forEach(item=>{
  const d = document.createElement("details");
  d.innerHTML = `<summary>${item.q}</summary><p>${item.a}</p>`;
  faqWrap.appendChild(d);
});

const params = new URLSearchParams(location.search);
if(params.get("open")==="promos"){ showTab("promos"); }
