(function () {
  "use strict";

  // Все цены, размеры и описания взяты из постов канала t.me/postanimalistica
  var ITEMS = [
    { id: "dozhdevaya", cat: "pot", name: "Дождевая лягушка", price: "2400–2900 ₽", stock: true,
      size: "Поддон 10×10 см, отверстие под растение 5,5 см",
      text: "Классика, с неё началась вся горшечная история. Бывает с пятнами из синего муранского стекла и синими глазами. Сажать можно прямо в бетон: он ничего не боится и растениям не вредит." },
    { id: "rogatka", cat: "pot", name: "Чакская рогатка", price: "2200–3100 ₽", stock: true,
      size: "Поддон 10×10 см, отверстие под растение 5,5 см",
      text: "Украшена разными камушками, у каждой свой узор. Цена зависит от отделки: с камнями и стёклышками дороже." },
    { id: "vodonos-dengi", cat: "pot", name: "Водонос", price: "1900–3200 ₽", stock: true,
      size: "",
      text: "Орущий универсал. Что ест бетонный водонос: ручки и карандаши, ключи, заколки, деньги, больше денег. Под растение тоже можно, но только лицом в окно." },
    { id: "vodonos-oret", cat: "pot", name: "Водонос-горшок большой", price: "3800 ₽", stock: false,
      size: "",
      text: "Самый большой из жабогоршков. Широкая пасть, внимательные глаза и характер." },
    { id: "zhaba-s-ruchkami", cat: "pot", name: "Жаба с ручками", price: "3100 ₽, с камнями 3600 ₽", stock: false,
      size: "",
      text: "Держит растение двумя лапами. Шляпа опциональна." },
    { id: "skaty", cat: "pot", name: "Скатокашпо", price: "Цена по запросу", stock: false,
      size: "Объём 585 мл, вес 2,1 кг",
      text: "Шесть скатов в одной композиции, гармоничной с любого ракурса. На форму ушло около 50 часов работы." },
    { id: "opossum", cat: "beast", name: "Опоссум", price: "3100 ₽, большой 3500 ₽", stock: false,
      size: "",
      text: "Горшок-опоссум с открытой пастью. Был даже вариант с глазами из шариков от подшипников: ровные и одинаковые, выглядят специфично." },
    { id: "pesec", cat: "beast", name: "Песец летний", price: "4100 ₽", stock: false,
      size: "",
      text: "Белый бетон и синие стеклянные глаза. По словам автора, оберег от созвучного слова." },
    { id: "kapibara", cat: "beast", name: "Капибара", price: "2900 ₽, большая 3800 ₽", stock: false,
      size: "",
      text: "Спокойная, как и положено капибаре. Есть два размера." },
    { id: "alpaka", cat: "beast", name: "Альпака", price: "3900–4100 ₽", stock: false,
      size: "",
      text: "Милашка альпака со своим зелёным хохолком: растение сажается прямо в спину." },
    { id: "manul", cat: "beast", name: "Манул", price: "3700 ₽", stock: false,
      size: "",
      text: "Круглый, суровый и с растением на голове. Взгляд меняется от того, откуда падает свет." },
    { id: "trigekkone", cat: "small", name: "Тригекконье для тилландсий", price: "1900–2300 ₽", stock: false,
      size: "",
      text: "Гранёная подставка с гекконами для воздушных растений, которым не нужна земля." },
    { id: "zmei", cat: "small", name: "Змейки нагоршечные", price: "900 ₽", stock: false,
      size: "",
      text: "Вешаются на край любого горшка. Белые участки светятся в темноте. ГМО-змеи, как говорит автор." },
    { id: "mikro", cat: "small", name: "Микрозвери", price: "450–500 ₽", stock: true,
      size: "",
      text: "Микрожабы, крокодилы, коты, выдры, свинки и годзилла. Микрожаба или нежаба на выбор идёт в подарок к каждой большой штуке." },
    { id: "zhabucifer", night: "zhabucifer-svet", cat: "lamp", name: "Жабуцифер", price: "4900–5400 ₽", stock: true,
      size: "Размером с большую кружку, вес больше 1 кг",
      text: "Лампа-рогатая чесночница. Светятся стеклянные глаза и отверстия на спине. Работает от розетки через адаптер. Брутальный настольный бро для айтишника." },
    { id: "uzkorot-lampa", night: "uzkorot-svet", cat: "lamp", name: "Лампа-узкорот", price: "7500 ₽", stock: false,
      size: "Основание 15,2×15,2 см, длина около 21 см, вес 3 кг",
      text: "С идеи этой лампы всё и началось. Внутри обычный патрон, можно вкрутить даже умную лампочку. Питание от розетки." },
    { id: "tyulen", cat: "lamp", name: "Тюлень", price: "9200 ₽", stock: true,
      size: "",
      text: "Тюленья голова-лампа со светящимися усами из оптоволокна. Сейчас ждёт дома чёрный: автор считает, что он нерп. Можно предзаказать." }
  ];

  var ORDER = ["dozhdevaya", "rogatka", "zhabucifer", "vodonos-dengi", "pesec", "tyulen", "manul", "uzkorot-lampa",
    "opossum", "alpaka", "vodonos-oret", "kapibara", "zhaba-s-ruchkami", "skaty", "trigekkone", "zmei", "mikro"];
  ITEMS.sort(function (a, b) { return ORDER.indexOf(a.id) - ORDER.indexOf(b.id); });

  ITEMS.forEach(function (i) { i.price = i.price.replace(/ ₽/g, "\u00a0₽"); });

  var TG = "https://t.me/Polarease";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function orderLink(item) {
    var msg = "Здравствуйте, Ольга! Пишу с сайта Postanimalistica. Хочу заказать: " +
      item.name + " (" + item.price + "). Подскажете, есть ли в наличии?";
    return TG + "?text=" + encodeURIComponent(msg);
  }
  function isNight() { return document.body.classList.contains("night"); }
  function photo(item) { return "img/" + ((isNight() && item.night) ? item.night : item.id) + ".jpg"; }

  // ---------- Каталог ----------
  var grid = $("#grid");
  function render(filter) {
    grid.innerHTML = "";
    var list = ITEMS.filter(function (i) { return filter === "all" || i.cat === filter; });
    list.forEach(function (item, n) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "card" + (item.night ? " has-night" : "") + (reduce ? "" : " enter");
      b.style.animationDelay = (n * 0.04) + "s";
      b.setAttribute("data-open", item.id);
      b.setAttribute("aria-label", item.name + ", " + item.price + ", " + (item.stock ? "в наличии" : "под заказ"));
      b.innerHTML =
        '<span class="card-photo"><img src="' + photo(item) + '" alt="" loading="lazy" width="800" height="533">' +
          '<span class="status' + (item.stock ? " in" : "") + '">' + (item.stock ? "в наличии" : "под заказ") + '</span></span>' +
        '<span class="card-base" aria-hidden="true"></span>' +
        '<span class="card-body">' +
          '<span class="card-name">' + item.name + '</span>' +
          '<span class="card-price">' + item.price + '</span>' +
        '</span>';
      grid.appendChild(b);
    });
  }
  render("all");

  $$(".filter").forEach(function (f) {
    f.addEventListener("click", function () {
      $$(".filter").forEach(function (x) { x.classList.remove("is-on"); x.setAttribute("aria-pressed", "false"); });
      f.classList.add("is-on"); f.setAttribute("aria-pressed", "true");
      render(f.getAttribute("data-filter"));
    });
  });

  // ---------- Вкладки ----------
  var tabs = $$(".tab");
  function showTab(name, focus) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("data-tab") === name;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on) {
        var bar = t.parentNode;
        bar.scrollLeft = t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2;
        if (focus) t.focus();
      }
    });
    $$(".panel").forEach(function (p) {
      var on = p.id === "p-" + name;
      p.hidden = !on;
      p.classList.toggle("is-active", on);
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { showTab(t.getAttribute("data-tab")); });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var j = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      showTab(tabs[j].getAttribute("data-tab"), true);
    });
  });
  $$("[data-go]").forEach(function (b) {
    b.addEventListener("click", function () {
      showTab(b.getAttribute("data-go"));
      $("#board").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    });
  });

  // ---------- Карточка ----------
  var modal = $("#modal");
  function openItem(id) {
    var item = ITEMS.filter(function (i) { return i.id === id; })[0];
    if (!item) return;
    var img = $("#m-img");
    img.src = photo(item);
    img.alt = item.name + ", бетон, ручная работа";
    $("#m-title").textContent = item.name;
    $("#m-price").textContent = item.price;
    $("#m-size").textContent = item.size;
    $("#m-text").textContent = item.text;
    var st = $("#m-status");
    st.textContent = item.stock ? "в наличии" : "под заказ";
    st.className = "status" + (item.stock ? " in" : "");
    $("#m-order").href = orderLink(item);
    var g = $("#m-glow");
    g.hidden = !item.night;
    if (item.night) {
      var dark = isNight();
      g.textContent = dark ? "Включить свет" : "Погасить свет";
      g.onclick = function () {
        dark = !dark;
        img.src = "img/" + (dark ? item.night : item.id) + ".jpg";
        g.textContent = dark ? "Включить свет" : "Погасить свет";
      };
    }
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
  }
  function closeModal() { if (modal.open) modal.close(); }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-open]");
    if (t) openItem(t.getAttribute("data-open"));
  });
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });

  // ---------- Свет ----------
  var sw = $("#lightSwitch");
  sw.addEventListener("click", function () {
    var night = document.body.classList.toggle("night");
    sw.setAttribute("aria-pressed", night ? "true" : "false");
    sw.classList.toggle("pulled", night);
    $(".cord-label", sw).textContent = night ? "Включить свет" : "Выключить свет";
    $(".arch-day").setAttribute("aria-hidden", night ? "true" : "false");
    $(".arch-night").setAttribute("aria-hidden", night ? "false" : "true");
    if (!reduce) { sw.classList.remove("tug"); void sw.offsetWidth; sw.classList.add("tug"); }
    $$(".card.has-night").forEach(function (c) {
      var item = ITEMS.filter(function (i) { return i.id === c.getAttribute("data-open"); })[0];
      $("img", c).src = photo(item);
    });
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", night ? "#1f1d1a" : "#c9c6be");
  });
})();
