// ---------- Menu data ----------
const CATEGORIES = [
  { id: "all",       label: "All" },
  { id: "coffee",    label: "☕ Coffee" },
  { id: "tea",       label: "🍵 Tea" },
  { id: "bubble",    label: "🧋 Bubble Tea" },
  { id: "smoothie",  label: "🍓 Smoothies" },
  { id: "juice",     label: "🍊 Fresh Juice" },
  { id: "shake",     label: "🥛 Shakes" },
  { id: "mocktail",  label: "🍹 Mocktails" },
  { id: "soda",      label: "🥤 Sodas & Lemonade" },
];

// temp: "hot" | "cold" | "both";  milk: offers milk choice;  vegan: vegan as default
const DRINKS = [
  // Coffee
  { name: "Espresso", cat: "coffee", price: 2.75, emoji: "☕", color: "#6b4430", temp: "hot", vegan: true, caffeine: true, desc: "A double shot of our house blend — chocolate, cherry, toasted almond." },
  { name: "Flat White", cat: "coffee", price: 4.25, emoji: "☕", color: "#b88760", temp: "hot", milk: true, caffeine: true, desc: "Velvety microfoam poured over a ristretto double." },
  { name: "Caramel Latte", cat: "coffee", price: 4.95, emoji: "☕", color: "#c99a6b", temp: "both", milk: true, caffeine: true, desc: "Espresso, steamed milk and house salted caramel." },
  { name: "Mocha", cat: "coffee", price: 4.95, emoji: "☕", color: "#7a4b35", temp: "both", milk: true, caffeine: true, desc: "Dark chocolate ganache meets espresso and milk." },
  { name: "Cold Brew", cat: "coffee", price: 4.50, emoji: "🧊", color: "#4a2e22", temp: "cold", vegan: true, caffeine: true, desc: "Steeped 18 hours for a smooth, low-acid kick." },
  { name: "Vanilla Sweet Cream Cold Brew", cat: "coffee", price: 5.25, emoji: "🧊", color: "#8a5f45", temp: "cold", milk: true, caffeine: true, desc: "Cold brew topped with a float of vanilla cream." },

  // Tea
  { name: "Matcha Latte", cat: "tea", price: 5.25, emoji: "🍵", color: "#8fb36a", temp: "both", milk: true, caffeine: true, desc: "Ceremonial-grade matcha whisked into milk." },
  { name: "Masala Chai", cat: "tea", price: 4.50, emoji: "🫖", color: "#c48a55", temp: "both", milk: true, caffeine: true, desc: "Assam simmered with cardamom, ginger, clove and cinnamon." },
  { name: "London Fog", cat: "tea", price: 4.50, emoji: "🫖", color: "#a9a1b8", temp: "hot", milk: true, caffeine: true, desc: "Earl Grey, vanilla and steamed milk." },
  { name: "Jasmine Green", cat: "tea", price: 3.50, emoji: "🍵", color: "#cbd98a", temp: "both", vegan: true, caffeine: true, desc: "Fragrant loose-leaf green tea scented with jasmine." },
  { name: "Peach Iced Tea", cat: "tea", price: 3.95, emoji: "🍑", color: "#f6b48a", temp: "cold", vegan: true, caffeine: true, sweet: true, desc: "Black tea shaken with white-peach purée." },
  { name: "Chamomile Honey", cat: "tea", price: 3.50, emoji: "🌼", color: "#f3d675", temp: "hot", caffeine: false, desc: "Calming chamomile with a spoon of local honey." },

  // Bubble tea
  { name: "Classic Milk Tea", cat: "bubble", price: 5.50, emoji: "🧋", color: "#d8b48d", temp: "cold", milk: true, caffeine: true, sweet: true, desc: "Black milk tea with brown-sugar tapioca pearls." },
  { name: "Taro Milk Tea", cat: "bubble", price: 5.95, emoji: "🧋", color: "#b9a2d6", temp: "cold", milk: true, caffeine: false, sweet: true, desc: "Creamy, nutty taro with chewy pearls." },
  { name: "Brown Sugar Tiger", cat: "bubble", price: 6.25, emoji: "🧋", color: "#a8724a", temp: "cold", milk: true, caffeine: false, sweet: true, desc: "Fresh milk striped with brown-sugar syrup and warm pearls." },
  { name: "Mango Passion Fruit Tea", cat: "bubble", price: 5.75, emoji: "🥭", color: "#ffc14d", temp: "cold", vegan: true, caffeine: true, sweet: true, desc: "Green tea, mango and passion fruit with popping boba." },
  { name: "Strawberry Matcha", cat: "bubble", price: 6.25, emoji: "🍓", color: "#f19bb0", temp: "cold", milk: true, caffeine: true, sweet: true, desc: "Layered strawberry purée, milk and matcha." },

  // Smoothies
  { name: "Berry Blast", cat: "smoothie", price: 6.50, emoji: "🫐", color: "#9a6bc0", temp: "cold", vegan: true, caffeine: false, desc: "Blueberry, strawberry, raspberry, banana, apple juice." },
  { name: "Tropical Sunrise", cat: "smoothie", price: 6.50, emoji: "🍍", color: "#ffb347", temp: "cold", vegan: true, caffeine: false, desc: "Mango, pineapple, banana and coconut water." },
  { name: "Green Machine", cat: "smoothie", price: 6.95, emoji: "🥬", color: "#7cc27a", temp: "cold", vegan: true, caffeine: false, desc: "Spinach, kale, apple, cucumber, ginger, lime." },
  { name: "PB Banana Power", cat: "smoothie", price: 7.25, emoji: "🍌", color: "#e8c37e", temp: "cold", milk: true, caffeine: false, desc: "Peanut butter, banana, oats, honey and milk." },
  { name: "Açaí Dream", cat: "smoothie", price: 7.50, emoji: "🍇", color: "#6d3b73", temp: "cold", vegan: true, caffeine: false, desc: "Açaí, blueberry, banana, almond milk." },

  // Juice
  { name: "Fresh Orange", cat: "juice", price: 4.95, emoji: "🍊", color: "#ff9f3a", temp: "cold", vegan: true, caffeine: false, desc: "Just oranges. Pressed this morning." },
  { name: "Watermelon Mint", cat: "juice", price: 5.25, emoji: "🍉", color: "#ff6f7d", temp: "cold", vegan: true, caffeine: false, desc: "Watermelon and fresh mint, nothing else." },
  { name: "Beet It", cat: "juice", price: 5.95, emoji: "🍠", color: "#a43c5b", temp: "cold", vegan: true, caffeine: false, desc: "Beetroot, carrot, apple, lemon, ginger." },
  { name: "Carrot Ginger Zing", cat: "juice", price: 5.50, emoji: "🥕", color: "#ff8a3d", temp: "cold", vegan: true, caffeine: false, desc: "Carrot, orange, turmeric and a lot of ginger." },
  { name: "Green Apple Celery", cat: "juice", price: 5.50, emoji: "🍏", color: "#a7d36b", temp: "cold", vegan: true, caffeine: false, desc: "Crisp apple, celery, cucumber and lemon." },

  // Shakes
  { name: "Vanilla Bean Shake", cat: "shake", price: 6.25, emoji: "🍦", color: "#f3e3c3", temp: "cold", caffeine: false, sweet: true, desc: "Real vanilla-bean ice cream, whipped thick." },
  { name: "Double Chocolate Shake", cat: "shake", price: 6.50, emoji: "🍫", color: "#6a3f2c", temp: "cold", caffeine: false, sweet: true, desc: "Chocolate ice cream, fudge sauce, cocoa nibs." },
  { name: "Strawberry Cheesecake Shake", cat: "shake", price: 6.95, emoji: "🍰", color: "#f7a8b8", temp: "cold", caffeine: false, sweet: true, desc: "Strawberries, cream cheese, graham crumble." },
  { name: "Cookies & Cream Shake", cat: "shake", price: 6.75, emoji: "🍪", color: "#cfc6bd", temp: "cold", caffeine: false, sweet: true, desc: "Vanilla ice cream blended with chocolate cookies." },
  { name: "Salted Caramel Shake", cat: "shake", price: 6.75, emoji: "🥤", color: "#d49a5a", temp: "cold", caffeine: false, sweet: true, desc: "House caramel, sea salt, vanilla ice cream." },

  // Mocktails
  { name: "Virgin Mojito", cat: "mocktail", price: 5.95, emoji: "🌿", color: "#8ed7a8", temp: "cold", vegan: true, caffeine: false, sweet: true, desc: "Muddled mint and lime, topped with soda." },
  { name: "Piña Colada (No Rum)", cat: "mocktail", price: 6.50, emoji: "🍍", color: "#f8e6a8", temp: "cold", vegan: true, caffeine: false, sweet: true, desc: "Pineapple and coconut cream, blended frosty." },
  { name: "Blue Lagoon", cat: "mocktail", price: 6.25, emoji: "🌊", color: "#58b7e8", temp: "cold", vegan: true, caffeine: false, sweet: true, desc: "Blue curaçao syrup, lemonade, citrus and sparkle." },
  { name: "Sunset Spritz", cat: "mocktail", price: 6.25, emoji: "🌅", color: "#ff8f6b", temp: "cold", vegan: true, caffeine: false, sweet: true, desc: "Blood orange, grapefruit and bitter-free aperitif soda." },
  { name: "Rose Lychee Fizz", cat: "mocktail", price: 6.50, emoji: "🌹", color: "#f6b7c8", temp: "cold", vegan: true, caffeine: false, sweet: true, desc: "Lychee, rose water and sparkling water." },

  // Sodas & lemonade
  { name: "Classic Lemonade", cat: "soda", price: 3.75, emoji: "🍋", color: "#fbe27a", temp: "cold", vegan: true, caffeine: false, sweet: true, desc: "Fresh-squeezed lemons, cane sugar, ice." },
  { name: "Pink Lemonade", cat: "soda", price: 3.95, emoji: "🍋", color: "#ffa9b9", temp: "cold", vegan: true, caffeine: false, sweet: true, desc: "Our lemonade with raspberry." },
  { name: "House Cola", cat: "soda", price: 3.50, emoji: "🥤", color: "#5a3324", temp: "cold", vegan: true, caffeine: true, sweet: true, desc: "Our own cola syrup — citrus, vanilla, spice." },
  { name: "Ginger Beer", cat: "soda", price: 3.75, emoji: "🫚", color: "#e2c070", temp: "cold", vegan: true, caffeine: false, sweet: true, desc: "Fiery fresh ginger, lime and bubbles." },
  { name: "Cherry Vanilla Cream Soda", cat: "soda", price: 4.25, emoji: "🍒", color: "#d9455f", temp: "cold", caffeine: false, sweet: true, desc: "Cherry and vanilla soda topped with a splash of cream." },
  { name: "Hot Chocolate", cat: "soda", price: 4.25, emoji: "☕", color: "#7d4a33", temp: "hot", milk: true, caffeine: false, sweet: true, desc: "Rich melted chocolate, steamed milk, marshmallows." },
];

const SIZES = [
  { id: "S", label: "Small", add: -0.5 },
  { id: "M", label: "Regular", add: 0 },
  { id: "L", label: "Large", add: 1.0 },
];
const MILKS = ["Whole", "Oat", "Soy", "Almond", "Skim"];
const SWEETS = ["0%", "25%", "50%", "75%", "100%"];

// ---------- Helpers ----------
const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toFixed(2);
const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label.replace(/^\S+\s/, "") ?? id;

const state = { cat: "all", q: "", cold: false, hot: false, vegan: false, decaf: false, cart: [] };

try {
  const saved = JSON.parse(localStorage.getItem("sipco-cart") || "[]");
  if (Array.isArray(saved)) state.cart = saved;
} catch { /* storage unavailable */ }
const saveCart = () => { try { localStorage.setItem("sipco-cart", JSON.stringify(state.cart)); } catch {} };

// ---------- Render menu ----------
function renderChips() {
  $("#chips").innerHTML = CATEGORIES.map((c) =>
    `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${c.id === state.cat}">${c.label}</button>`
  ).join("");
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  return DRINKS.filter((d) => {
    if (state.cat !== "all" && d.cat !== state.cat) return false;
    if (q && !(d.name + " " + d.desc + " " + catLabel(d.cat)).toLowerCase().includes(q)) return false;
    if (state.cold && d.temp === "hot") return false;
    if (state.hot && d.temp === "cold") return false;
    if (state.vegan && !(d.vegan || d.milk)) return false; // milk drinks can be made vegan
    if (state.decaf && d.caffeine) return false;
    return true;
  });
}

function renderGrid() {
  const list = filtered();
  $("#empty").hidden = list.length > 0;
  $("#grid").innerHTML = list.map((d, i) => {
    const idx = DRINKS.indexOf(d);
    const tags = [];
    if (d.temp === "hot") tags.push("Hot");
    else if (d.temp === "cold") tags.push("Iced");
    else tags.push("Hot or iced");
    if (d.vegan) tags.push("Vegan");
    else if (d.milk) tags.push("Vegan option");
    if (!d.caffeine) tags.push("No caffeine");
    return `
      <article class="drink" style="animation-delay:${Math.min(i, 12) * 30}ms">
        <div class="drink-art" style="background:${d.color}22">
          <div class="tags">${tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <span aria-hidden="true">${d.emoji}</span>
        </div>
        <div class="drink-body">
          <div class="drink-top"><h3>${d.name}</h3><span class="price">${money(d.price)}</span></div>
          <p>${d.desc}</p>
          <button class="btn btn-primary" data-add="${idx}">Add to order</button>
        </div>
      </article>`;
  }).join("");
}

// ---------- Customize modal ----------
let current = null;
function seg(name, options, checked) {
  return options.map((o) => {
    const val = typeof o === "string" ? o : o.id;
    const lab = typeof o === "string" ? o : `${o.label}${o.add ? ` (${o.add > 0 ? "+" : "−"}${money(Math.abs(o.add))})` : ""}`;
    return `<label><input type="radio" name="${name}" value="${val}" ${val === checked ? "checked" : ""}><span>${lab}</span></label>`;
  }).join("");
}

function openModal(idx) {
  current = DRINKS[idx];
  const d = current;
  $("#mHero").style.background = d.color + "33";
  $("#mHero").textContent = d.emoji;
  $("#mName").textContent = d.name;
  $("#mDesc").textContent = d.desc;
  $("#mSize").innerHTML = seg("size", SIZES, "M");
  $("#mMilkSet").hidden = !d.milk;
  $("#mMilk").innerHTML = seg("milk", MILKS, "Whole");
  $("#mSweetSet").hidden = !d.sweet;
  $("#mSweet").innerHTML = seg("sweet", SWEETS, "100%");
  updateModalPrice();
  $("#modal").showModal();
}
function updateModalPrice() {
  const size = SIZES.find((s) => s.id === $("#modalForm").size.value);
  $("#mAdd").textContent = `Add · ${money(current.price + size.add)}`;
}

$("#modalForm").addEventListener("change", (e) => { if (e.target.name === "size") updateModalPrice(); });
$("#modal").addEventListener("close", () => {
  if ($("#modal").returnValue !== "add" || !current) return;
  const f = $("#modalForm");
  const size = SIZES.find((s) => s.id === f.size.value);
  const opts = [size.label];
  if (current.milk) opts.push(f.milk.value + " milk");
  if (current.sweet && f.sweet.value !== "100%") opts.push(f.sweet.value + " sweet");
  addToCart({ name: current.name, emoji: current.emoji, color: current.color, price: current.price + size.add, opts: opts.join(" · ") });
  $("#modal").returnValue = "";
});

// ---------- Cart ----------
function addToCart(item) {
  const key = item.name + "|" + item.opts;
  const existing = state.cart.find((c) => c.key === key);
  if (existing) existing.qty++;
  else state.cart.push({ ...item, key, qty: 1 });
  saveCart();
  renderCart();
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  toast(`${item.name} added to your order`);
}

function renderCart() {
  const count = state.cart.reduce((n, c) => n + c.qty, 0);
  const total = state.cart.reduce((n, c) => n + c.qty * c.price, 0);
  $("#cartCount").textContent = count;
  $("#cartTotal").textContent = money(total);
  $("#cartEmpty").hidden = count > 0;
  $("#checkout").disabled = count === 0;
  $("#cartList").innerHTML = state.cart.map((c, i) => `
    <li class="cart-item">
      <div class="ci-art" style="background:${c.color}33">${c.emoji}</div>
      <div><strong>${c.name}</strong><small>${c.opts} · ${money(c.price)}</small></div>
      <div class="qty">
        <button data-dec="${i}" aria-label="Remove one ${c.name}">−</button>
        <span>${c.qty}</span>
        <button data-inc="${i}" aria-label="Add one ${c.name}">+</button>
      </div>
    </li>`).join("");
}

function setDrawer(open) {
  $("#drawer").classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", String(!open));
  $("#scrim").hidden = !open;
}

$("#cartList").addEventListener("click", (e) => {
  const inc = e.target.dataset.inc, dec = e.target.dataset.dec;
  if (inc !== undefined) state.cart[inc].qty++;
  else if (dec !== undefined) {
    if (--state.cart[dec].qty <= 0) state.cart.splice(dec, 1);
  } else return;
  saveCart(); renderCart();
});

$("#checkout").addEventListener("click", () => {
  const n = Math.floor(100 + Math.random() * 900);
  state.cart = []; saveCart(); renderCart(); setDrawer(false);
  toast(`Order #${n} placed! Ready for pickup in about 10 minutes.`, 4000);
});

// ---------- Toast ----------
let toastTimer;
function toast(msg, ms = 2200) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), ms);
}

// ---------- Open-now indicator ----------
function renderOpenNow() {
  const now = new Date();
  const day = now.getDay(); // 0 = Sun
  const h = now.getHours() + now.getMinutes() / 60;
  const [open, close] = day === 0 ? [8, 20] : day >= 5 ? [7, 23] : [7, 21];
  const el = $("#openNow");
  const isOpen = h >= open && h < close;
  el.textContent = isOpen ? "● Open now" : "● Closed now";
  el.className = "open-now " + (isOpen ? "is-open" : "is-closed");
}

// ---------- Wire up ----------
$("#chips").addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  state.cat = b.dataset.cat;
  renderChips(); renderGrid();
});
$("#search").addEventListener("input", (e) => { state.q = e.target.value; renderGrid(); });
$("#fCold").addEventListener("change", (e) => { state.cold = e.target.checked; if (state.cold) { state.hot = false; $("#fHot").checked = false; } renderGrid(); });
$("#fHot").addEventListener("change", (e) => { state.hot = e.target.checked; if (state.hot) { state.cold = false; $("#fCold").checked = false; } renderGrid(); });
$("#fVegan").addEventListener("change", (e) => { state.vegan = e.target.checked; renderGrid(); });
$("#fCaffeine").addEventListener("change", (e) => { state.decaf = e.target.checked; renderGrid(); });
$("#grid").addEventListener("click", (e) => {
  const b = e.target.closest("[data-add]");
  if (b) openModal(+b.dataset.add);
});
$("#cartOpen").addEventListener("click", () => setDrawer(true));
$("#cartClose").addEventListener("click", () => setDrawer(false));
$("#scrim").addEventListener("click", () => setDrawer(false));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setDrawer(false); });
$("#newsletter").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#newsMsg").textContent = "Thanks! You're on the list. 🎉";
  e.target.reset();
});
$("#year").textContent = new Date().getFullYear();

renderChips();
renderGrid();
renderCart();
renderOpenNow();
