
var products = [
  {name:{uz:"Telefon",ru:"Телефон",en:"Phone"},price:2500000},
  {name:{uz:"Noutbuk",ru:"Ноутбук",en:"Laptop"},price:7500000},
  {name:{uz:"Planshet",ru:"Планшет",en:"Tablet"},price:3200000},
  {name:{uz:"Smart soat",ru:"Умные часы",en:"Smart Watch"},price:550000},
  {name:{uz:"Quloqchin",ru:"Наушники",en:"Headphones"},price:180000},
  {name:{uz:"Monitor",ru:"Монитор",en:"Monitor"},price:2100000},
  {name:{uz:"Printer",ru:"Принтер",en:"Printer"},price:1850000},
  {name:{uz:"Klaviatura",ru:"Клавиатура",en:"Keyboard"},price:150000},
  {name:{uz:"Sichqoncha",ru:"Мышь",en:"Mouse"},price:90000},
  {name:{uz:"Powerbank",ru:"Пауэрбанк",en:"Powerbank"},price:230000},
  {name:{uz:"USB fleshka",ru:"Флешка",en:"USB Flash"},price:65000},
  {name:{uz:"Wi-Fi router",ru:"Роутер",en:"Router"},price:420000},
  {name:{uz:"Televizor",ru:"Телевизор",en:"TV"},price:6800000},
  {name:{uz:"Konditsioner",ru:"Кондиционер",en:"AC"},price:9500000},
  {name:{uz:"Muzlatgich",ru:"Холодильник",en:"Fridge"},price:8800000},
  {name:{uz:"Kir yuvish mashinasi",ru:"Стиральная машина",en:"Washing Machine"},price:7200000},
  {name:{uz:"Dazmol",ru:"Утюг",en:"Iron"},price:420000},
  {name:{uz:"Blender",ru:"Блендер",en:"Blender"},price:540000},
  {name:{uz:"Kofe mashina",ru:"Кофемашина",en:"Coffee Machine"},price:4200000}
];

var lang = "uz";
var total = 0;

var productsDiv = document.getElementById("products");
var cartItems = document.getElementById("cartItems");
var totalEl = document.getElementById("total");
var langSelect = document.getElementById("lang");

function renderProducts() {
  productsDiv.innerHTML = "";

  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var div = document.createElement("div");
    div.className = "product";

    div.innerHTML =
      "<h3>" + p.name[lang] + "</h3>" +
      "<p>" + p.price + " so‘m</p>" +
      "<button onclick='addToCart(" + i + ")'>Savatga qo‘shish</button>";

    productsDiv.appendChild(div);
  }
}

function addToCart(i) {
  var li = document.createElement("li");
  li.innerHTML = products[i].name[lang] + " - " + products[i].price + " so‘m";
  cartItems.appendChild(li);

  total += products[i].price;
  totalEl.innerHTML = total;
}

langSelect.onchange = function () {
  lang = this.value;
  renderProducts();
};

renderProducts();