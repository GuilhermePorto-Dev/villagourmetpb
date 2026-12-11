if ("scrollRestoration" in history) history.scrollRestoration = "manual";
/* =========================================================
   CONFIGURAÇÃO — dados do restaurante
   ========================================================= */
const CONFIG = {
  whatsapp: "5561992973432",
  phoneLabel: "(61) 99297-3432",
  address: "Rua Jesus Meireles, Qd. 4, Lt. 1, nº 1032 – BR-080, Padre Bernardo – GO, 73700-000",
  mapsQuery: "Villa Gourmet, Rua Jesus Meireles 1032, Padre Bernardo - GO, 73700-000",
  defaultMsg: "Olá, Villa Gourmet! Vim pelo site e gostaria de fazer um pedido.",
  timeZone: "America/Sao_Paulo",
};

/* Horário de funcionamento. Índice = dia da semana (0 = domingo).
   [abre, fecha] em horas; 26 = 02h do dia seguinte. null = fechado. */
const HOURS = [
  [16, 24], // domingo
  null,     // segunda
  [16, 24], // terça
  [16, 24], // quarta
  [16, 24], // quinta
  [16, 26], // sexta
  [16, 26], // sábado
];
const DAY_NAMES = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

/* Cardápio. Item com preço único: { n, d, p }.
   Item com opções: { n, d, v: [{ l: "rótulo", p }] }.  p: null = "consulte". */
const MENU = [
  { id: "porcoes", label: "Porções",
    note: "Adicionais: queijo R$ 5,99 · cebola R$ 3,99",
    items: [
      { n: "Picanha Maturatta", d: "600 g · acompanha mandioca", p: 92.9, tag: "Destaque" },
      { n: "Alcatra Maturatta", d: "600 g · acompanha mandioca", p: 67.9 },
      { n: "Cupim Maturatta", d: "600 g · acompanha mandioca", p: 74.9 },
      { n: "Carne de sol", d: "600 g · acompanha mandioca", p: 74.9 },
      { n: "Carneiro", d: "600 g · acompanha mandioca", p: 74.9 },
      { n: "Isca de tilápia", d: "600 g · acompanha molho", p: 72.9, tag: "Queridinha" },
      { n: "Frango à passarinho", d: "1 kg · acompanha molho", p: 39.9 },
      { n: "Tulipinhas", d: "1 kg · acompanha molho", p: 49.9 },
      { n: "Filé de frango grelhado", d: "600 g · acompanha mandioca", p: 42.9 },
      { n: "Calabresa acebolada", d: "600 g · acompanha pão e molho", p: 39.9 },
      { n: "Costelinha suína", d: "1 kg · acompanha mandioca", p: 49.9 },
      { n: "Panceta à pururuca", d: "1 kg · acompanha mandioca", p: 42.9 },
      { n: "Tábua de frios", d: "Queijo em cubos, azeitona, palmito, presunto e salaminho", p: 59.9 },
      { n: "Camarão alho e óleo", d: "500 g · molho shoyu", p: null },
      { n: "Camarão empanado", d: "500 g · acompanha molho", p: 80.9 },
    ]},
  { id: "parrillas", label: "Parrillas",
    note: "Acompanham arroz, feijão tropeiro, batatas rústicas com queijo e vinagrete.",
    items: [
      { n: "Picanha Maturatta", d: "Corte nobre maturado, na brasa.", v: [{ l: "1 pessoa · 300 g", p: 76.9 }, { l: "2 pessoas · 600 g", p: 112.9 }], tag: "Destaque" },
      { n: "Ancho Maturatta", d: "Suculento e marmorizado.", v: [{ l: "1 pessoa · 300 g", p: 52.9 }, { l: "2 pessoas · 600 g", p: 84.9 }] },
      { n: "Alcatra Maturatta", d: "Macia e saborosa.", v: [{ l: "1 pessoa · 300 g", p: 52.9 }, { l: "2 pessoas · 600 g", p: 84.9 }] },
      { n: "Cupim Maturatta", d: "Derretendo de macio.", v: [{ l: "1 pessoa · 300 g", p: 52.9 }, { l: "2 pessoas · 600 g", p: 84.9 }] },
      { n: "Bisteca suína", d: "Grelhada no ponto.", v: [{ l: "1 pessoa · 300 g", p: 34.9 }, { l: "2 pessoas · 600 g", p: 52.9 }] },
      { n: "Filé de frango", d: "Leve e bem temperado.", v: [{ l: "1 pessoa · 300 g", p: 34.9 }, { l: "2 pessoas · 600 g", p: 52.9 }] },
    ]},
  { id: "burguer", label: "Villa Burguer",
    note: "Trio: hambúrguer + batata frita + refri 310 ml ou suco de laranja (Kids: refri mini). Adicionais: queijo, bacon ou ovo R$ 3,99 · molhos especiais R$ 3,99.",
    items: [
      { n: "Villa Burguer", d: "Pão, hambúrguer duplo de 120 g, muçarela, bacon crocante, ovo e cebola roxa caramelizada com BBQ.", v: [{ l: "Sanduíche", p: 23.9 }, { l: "Trio", p: 34.9 }], tag: "Da casa" },
      { n: "Villa Cheddar e Bacon", d: "Pão, hambúrguer de 120 g, cheddar, bacon crocante e cebola roxa caramelizada com BBQ.", v: [{ l: "Sanduíche", p: 22.9 }, { l: "Trio", p: 33.9 }] },
      { n: "Villa Duplo Cheddar e Bacon", d: "Pão, hambúrguer duplo de 120 g, cheddar duplo, bacon crocante, ovo, cebola caramelizada com BBQ, alface e tomate.", v: [{ l: "Sanduíche", p: 31.9 }, { l: "Trio", p: 43.9 }] },
      { n: "Villa Cupim", d: "Pão, hambúrguer de cupim de 120 g, bacon e muçarela.", v: [{ l: "Sanduíche", p: 22.9 }, { l: "Trio", p: 33.9 }] },
      { n: "Villa Prato", d: "Pão, hambúrguer de 120 g, queijo prato, bacon crocante, cebola caramelizada com BBQ, alface e tomate.", v: [{ l: "Sanduíche", p: 21.9 }, { l: "Trio", p: 33.9 }] },
      { n: "Villa Frango", d: "Pão, hambúrguer de frango de 120 g, cheddar, bacon crocante, alface e tomate.", v: [{ l: "Sanduíche", p: 18.9 }, { l: "Trio", p: 31.9 }] },
      { n: "Villa Kids", d: "Pão, hambúrguer de 120 g, muçarela, alface e tomate.", v: [{ l: "Sanduíche", p: 12.9 }, { l: "Trio Kids", p: 18.9 }] },
    ]},
  { id: "fritas", label: "Fritas", items: [
    { n: "Batata frita P", d: "Porção de 200 g", p: 9.9 },
    { n: "Batata frita M", d: "Porção de 400 g", p: 19.9 },
    { n: "Batata frita Super M", d: "400 g + 100 g de queijo + 100 g de bacon, com muçarela ou cheddar", p: 29.9 },
    { n: "Batata frita G", d: "Porção de 800 g", p: 29.9 },
    { n: "Batata frita Super G", d: "800 g + 100 g de queijo + 100 g de bacon, com muçarela ou cheddar", p: 39.9, tag: "Pra galera" },
  ]},
  { id: "pizzas", label: "Pizzas & Chopp", items: [
    { n: "Pizza", d: "Inteira ou meio a meio. Pergunte os sabores e tamanhos no WhatsApp.", p: null },
    { n: "Chopp gelado", d: "Tirado na hora. Promoções especiais em dia de jogo.", p: null },
  ]},
];

/* ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const brl = (v) => v == null ? "Consulte" : v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const waLink = (msg) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg || CONFIG.defaultMsg)}`;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const variants = (it) => it.v || [{ l: null, p: it.p }];

/* ---------- Config bindings ---------- */
$$("[data-wa]").forEach((a) => {
  a.href = waLink(a.dataset.waMsg);
  a.target = "_blank";
  a.rel = "noopener";
});
$$("[data-cfg]").forEach((el) => { el.textContent = CONFIG[el.dataset.cfg]; });
$$("[data-maps]").forEach((a) => { a.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery)}`; });
const map = $("[data-map]");
if (map) map.src = `https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.mapsQuery)}&z=16&output=embed`;
$("[data-year]").textContent = new Date().getFullYear();

/* ---------- Horários + aberto agora ---------- */
const hh = (h) => `${String(h % 24).padStart(2, "0")}h`;
function nowInBrazil() {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: CONFIG.timeZone, weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t)?.value;
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, hour: (+get("hour") % 24) + (+get("minute")) / 60 };
}
function openStatus() {
  const { day, hour } = nowInBrazil();
  const today = HOURS[day];
  const yest = HOURS[(day + 6) % 7];
  if (yest && yest[1] > 24 && hour < yest[1] - 24) return { open: true, text: `Aberto agora · até ${hh(yest[1])}` };
  if (today && hour >= today[0] && hour < today[1]) return { open: true, text: `Aberto agora · até ${hh(today[1])}` };
  if (today && hour < today[0]) return { open: false, text: `Abre hoje às ${hh(today[0])}` };
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    if (HOURS[d]) return { open: false, text: `Fechado · abre ${i === 1 ? "amanhã" : DAY_NAMES[d].toLowerCase()} às ${hh(HOURS[d][0])}` };
  }
  return { open: false, text: "Fechado" };
}
function renderHours() {
  const st = openStatus();
  $$("[data-status]").forEach((el) => {
    el.textContent = st.text;
    el.classList.toggle("is-closed", !st.open);
  });
  const { day } = nowInBrazil();
  const order = [2, 3, 4, 5, 6, 0, 1]; // terça → segunda
  const table = $("[data-hours]");
  if (table) table.innerHTML = order.map((d) => {
    const h = HOURS[d];
    return `<li class="${d === day ? "is-today" : ""}"><span>${DAY_NAMES[d]}</span><span>${h ? `${hh(h[0])} – ${hh(h[1])}` : "Fechado"}</span></li>`;
  }).join("");
}
renderHours();
setInterval(renderHours, 60000);

/* ---------- Loader ---------- */
const endLoading = () => document.body.classList.remove("is-loading");
window.addEventListener("load", () => setTimeout(endLoading, reduceMotion ? 0 : 900));
setTimeout(endLoading, 1800);

/* ---------- Header ---------- */
const header = $(".header");
let lastY = 0;
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle("is-solid", y > 40);
  header.classList.toggle("is-hidden", y > 600 && y > lastY && !document.body.classList.contains("menu-open"));
  lastY = y;
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Mobile menu ---------- */
const burger = $("[data-burger]");
const setMenu = (open) => {
  document.body.classList.toggle("menu-open", open);
  document.body.classList.toggle("no-scroll", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
};
burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
$$("[data-menu] a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

/* ---------- Active nav ---------- */
const navLinks = $$(".nav a");
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
navLinks.map((a) => $(a.getAttribute("href"))).forEach((s) => s && navObserver.observe(s));

/* ---------- Reveal ---------- */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); revealObs.unobserve(e.target); }
  });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
$$(".reveal").forEach((el) => revealObs.observe(el));

/* ---------- Parallax + pinned horizontal ---------- */
const parallaxEls = $$("[data-parallax]");
const spaces = $(".spaces");
const track = $("[data-hscroll]");
const pinMQ = matchMedia("(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)");
let progressBar;

function setupPin() {
  if (pinMQ.matches) {
    spaces.classList.add("is-pinned");
    if (!progressBar) {
      progressBar = document.createElement("div");
      progressBar.className = "spaces__progress";
      progressBar.innerHTML = "<i></i>";
      $(".spaces__pin").appendChild(progressBar);
    }
    const dist = track.scrollWidth - window.innerWidth;
    spaces.style.setProperty("--spaces-h", `${window.innerHeight + Math.max(dist, 0)}px`);
  } else {
    spaces.classList.remove("is-pinned");
    spaces.style.removeProperty("--spaces-h");
    track.style.transform = "";
  }
}
setupPin();
window.addEventListener("resize", setupPin);
pinMQ.addEventListener?.("change", setupPin);

let ticking = false;
function frame() {
  ticking = false;
  const vh = window.innerHeight;
  if (!reduceMotion) {
    parallaxEls.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const center = r.top + r.height / 2 - vh / 2;
      el.style.transform = `translate3d(0, ${center * parseFloat(el.dataset.parallax)}px, 0)`;
    });
  }
  if (spaces.classList.contains("is-pinned")) {
    const r = spaces.getBoundingClientRect();
    const total = spaces.offsetHeight - vh;
    const p = Math.min(Math.max(-r.top / total, 0), 1);
    const dist = track.scrollWidth - window.innerWidth;
    track.style.transform = `translate3d(${-p * dist}px, 0, 0)`;
    progressBar?.style.setProperty("--p", p);
  }
}
window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
window.addEventListener("load", () => { setupPin(); frame(); });
frame();

/* Arrastar com o mouse (trilho no tablet) */
(() => {
  let down = false, startX = 0, startScroll = 0, moved = false;
  track.addEventListener("pointerdown", (e) => {
    if (spaces.classList.contains("is-pinned") || e.pointerType !== "mouse") return;
    down = true; moved = false; startX = e.clientX; startScroll = track.scrollLeft;
    track.classList.add("is-dragging");
  });
  window.addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4) moved = true;
    track.scrollLeft = startScroll - dx;
  });
  window.addEventListener("pointerup", () => { down = false; track.classList.remove("is-dragging"); });
  track.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
})();

/* ---------- Bag (estado) ---------- */
const bag = new Map(JSON.parse(localStorage.getItem("vg-bag2") || "[]"));
function lookup(key) {
  const [c, i, v] = key.split(":");
  const it = MENU.find((x) => x.id === c)?.items[+i];
  const opt = it && variants(it)[+v];
  if (!opt) return null;
  return { name: opt.l ? `${it.n} (${opt.l})` : it.n, short: it.n, opt: opt.l, p: opt.p };
}
for (const k of [...bag.keys()]) if (!lookup(k)) bag.delete(k);

/* ---------- Cardápio ---------- */
const tabsEl = $("[data-tabs]");
const listEl = $("[data-menu-list]");
const noteEl = $("[data-menu-note]");
let currentCat = MENU[0].id;

function renderTabs() {
  tabsEl.innerHTML = MENU.map((c) =>
    `<button class="tab" role="tab" type="button" data-cat="${c.id}" aria-selected="${c.id === currentCat}">${c.label}</button>`
  ).join("");
}
function addBtn(key, label, price, name) {
  const q = bag.get(key) || 0;
  if (label) {
    return `<button class="opt${q ? " added" : ""}" type="button" data-add="${key}" aria-label="Adicionar ${name} – ${label}">
      <span class="opt__l">${label}</span><span class="opt__p">${brl(price)}</span><span class="opt__plus">${q ? q : "+"}</span></button>`;
  }
  return `<button class="dish__add${q ? " added" : ""}" type="button" data-add="${key}" aria-label="Adicionar ${name} ao pedido">${q ? q : "+"}</button>`;
}
function renderList() {
  const cat = MENU.find((c) => c.id === currentCat);
  noteEl.textContent = cat.note || "";
  noteEl.hidden = !cat.note;
  listEl.innerHTML = cat.items.map((it, i) => {
    const vs = variants(it);
    const tag = it.tag ? ` <span class="dish__tag">${it.tag}</span>` : "";
    if (it.v) {
      return `<article class="dish dish--opts" style="animation-delay:${i * 40}ms">
        <div class="dish__top"><h3 class="dish__name">${it.n}${tag}</h3></div>
        <p class="dish__desc">${it.d}</p>
        <div class="dish__opts">${vs.map((o, j) => addBtn(`${cat.id}:${i}:${j}`, o.l, o.p, it.n)).join("")}</div>
      </article>`;
    }
    return `<article class="dish" style="animation-delay:${i * 40}ms">
      <div class="dish__top"><h3 class="dish__name">${it.n}${tag}</h3><span class="dish__fill"></span><span class="dish__price${it.p == null ? " is-ask" : ""}">${brl(it.p)}</span></div>
      <p class="dish__desc">${it.d}</p>
      ${addBtn(`${cat.id}:${i}:0`, null, it.p, it.n)}
    </article>`;
  }).join("");
}
function selectCat(id) { currentCat = id; renderTabs(); renderList(); }
tabsEl.addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (b) selectCat(b.dataset.cat);
});
$$("[data-goto-cat]").forEach((a) => a.addEventListener("click", () => selectCat(a.dataset.gotoCat)));

/* ---------- Bag (UI) ---------- */
const bagEl = $("[data-bag]");
const itemsEl = $("[data-bag-items]");
const summaryEl = $("[data-bag-summary]");
const countEl = $("[data-bag-count]");
const totalEl = $("[data-bag-total]");
const askEl = $("[data-bag-ask]");
const fineEl = $("[data-bag-fine]");
const form = $("[data-bag-form]");
const toastEl = $("[data-toast]");
const fields = { addr: $('[data-field="addr"]'), table: $('[data-field="table"]'), pay: $('[data-field="pay"]') };
let toastTimer, lastFocus;

const save = () => localStorage.setItem("vg-bag2", JSON.stringify([...bag]));
function total() { let t = 0; bag.forEach((q, k) => { t += (lookup(k).p || 0) * q; }); return t; }
function count() { let c = 0; bag.forEach((q) => { c += q; }); return c; }
const hasAsk = () => [...bag.keys()].some((k) => lookup(k).p == null);
const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;

function renderBag() {
  const c = count();
  countEl.textContent = c;
  countEl.classList.toggle("has-items", c > 0);
  totalEl.textContent = brl(total());
  askEl.hidden = !hasAsk();
  bagEl.classList.toggle("is-empty", !bag.size);
  summaryEl.textContent = bag.size ? `${plural(c, "item", "itens")} · ${plural(bag.size, "prato", "pratos")} diferentes`.replace("1 prato diferentes", "1 prato") : "";
  if (!bag.size) {
    itemsEl.innerHTML = `<div class="drawer__empty"><svg viewBox="0 0 60 60"><path d="M30 3 57 30 30 57 3 30Z"/><path d="M30 11 49 30 30 49 11 30Z"/></svg><p>Seu pedido está vazio.<br>Escolha algo gostoso no cardápio.</p><a class="btn btn--dark btn--sm" href="#cardapio" data-close-bag>Ver cardápio</a></div>`;
    return;
  }
  itemsEl.innerHTML = [...bag].map(([k, q]) => {
    const it = lookup(k);
    const price = it.p == null ? "Valor a confirmar" : `${q} × ${brl(it.p)} = <b>${brl(it.p * q)}</b>`;
    return `<div class="line-item">
      <span class="line-item__name">${it.short}${it.opt ? `<span class="line-item__opt">${it.opt}</span>` : ""}</span>
      <span class="line-item__price">${price}</span>
      <div class="qty"><button type="button" data-dec="${k}" aria-label="${q === 1 ? "Remover" : "Diminuir"} ${it.name}">${q === 1 ? "×" : "−"}</button><span aria-label="Quantidade">${q}</span><button type="button" data-inc="${k}" aria-label="Aumentar ${it.name}">+</button></div>
    </div>`;
  }).join("") + `<button type="button" class="drawer__clear" data-clear-bag>Limpar pedido</button>`;
}
function add(key) {
  bag.set(key, (bag.get(key) || 0) + 1);
  save(); renderBag(); renderList();
  const btn = $(".bag-btn"); btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
  toast(`${lookup(key).name} adicionado`, true);
}
function toast(msg, withAction) {
  toastEl.innerHTML = `<span>${msg}</span>${withAction ? `<button type="button" data-open-bag>Ver pedido</button>` : ""}`;
  toastEl.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2600);
}
function openBag(open) {
  if (open === bagEl.classList.contains("is-open")) return;
  bagEl.classList.toggle("is-open", open);
  bagEl.setAttribute("aria-hidden", !open);
  document.body.classList.toggle("no-scroll", open);
  if (open) {
    lastFocus = document.activeElement;
    toastEl.classList.remove("is-on");
    $(".drawer__body").scrollTop = 0;
    setTimeout(() => $(".drawer__close").focus(), 300);
  } else if (lastFocus) lastFocus.focus({ preventScroll: true });
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-add],[data-inc],[data-dec],[data-open-bag],[data-close-bag],[data-clear-bag]");
  if (!t) return;
  if (t.dataset.add) add(t.dataset.add);
  else if (t.dataset.inc) { bag.set(t.dataset.inc, bag.get(t.dataset.inc) + 1); save(); renderBag(); renderList(); }
  else if (t.dataset.dec) {
    const q = bag.get(t.dataset.dec) - 1;
    q > 0 ? bag.set(t.dataset.dec, q) : bag.delete(t.dataset.dec);
    save(); renderBag(); renderList();
  }
  else if (t.hasAttribute("data-clear-bag")) {
    if (confirm("Remover todos os itens do pedido?")) { bag.clear(); save(); renderBag(); renderList(); }
  }
  else if (t.hasAttribute("data-open-bag")) openBag(true);
  else if (t.hasAttribute("data-close-bag")) openBag(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { openBag(false); setMenu(false); }
  // mantém o foco dentro do carrinho aberto
  if (e.key === "Tab" && bagEl.classList.contains("is-open")) {
    const f = $$("button, a[href], input, select, textarea", $(".drawer__panel")).filter((el) => el.offsetParent !== null);
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* Campos conforme a modalidade */
function syncMode() {
  const mode = form.mode.value;
  fields.addr.hidden = mode !== "Delivery";
  fields.table.hidden = mode !== "Na mesa";
  fields.pay.hidden = mode === "Na mesa";
  fineEl.textContent = mode === "Delivery"
    ? "Você revisa a mensagem antes de enviar. Taxa de entrega combinada no atendimento."
    : "Você revisa a mensagem antes de enviar.";
}
form.addEventListener("change", syncMode);
form.addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("is-invalid"));
syncMode();

function validate() {
  const bad = [];
  if (!form.elements["name"].value.trim()) bad.push(form.elements["name"]);
  if (form.mode.value === "Delivery" && !form.addr.value.trim()) bad.push(form.addr);
  $$(".field", form).forEach((f) => f.classList.remove("is-invalid"));
  bad.forEach((el) => el.closest(".field").classList.add("is-invalid"));
  if (bad.length) bad[0].focus();
  return !bad.length;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!bag.size) { toast("Adicione itens do cardápio primeiro"); return; }
  if (!validate()) return;
  const f = new FormData(form);
  const mode = f.get("mode");
  const lines = [...bag].map(([k, q]) => {
    const it = lookup(k);
    return `• ${q}x ${it.name} — ${it.p == null ? "a confirmar" : brl(it.p * q)}`;
  });
  const parts = [
    "Olá, Villa Gourmet! Quero fazer um pedido pelo site:",
    "",
    ...lines,
    "",
    `*Total estimado:* ${brl(total())}${hasAsk() ? " (+ itens a confirmar)" : ""}`,
    `*Modalidade:* ${mode}`,
    `*Nome:* ${f.get("name").trim()}`,
  ];
  if (mode === "Delivery") parts.push(`*Endereço:* ${f.get("addr").trim()}`);
  if (mode === "Na mesa" && f.get("table").trim()) parts.push(`*Mesa:* ${f.get("table").trim()}`);
  if (mode !== "Na mesa") parts.push(`*Pagamento:* ${f.get("pay")}`);
  if (f.get("obs").trim()) parts.push(`*Obs.:* ${f.get("obs").trim()}`);
  window.open(waLink(parts.join("\n")), "_blank", "noopener");
});

renderTabs(); renderList(); renderBag();
