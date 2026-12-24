(function () {
  var products = {
    sport: {
      price: 12900,
      size: "225/45 R18",
      index: "95Y XL",
      seasonKey: "season.summer",
      img: "img/tire-sport.svg",
      models: "Mazda 6, CX-5, Mazda 3"
    },
    ice: {
      price: 11400,
      size: "215/60 R16",
      index: "99T",
      seasonKey: "season.winter",
      img: "img/tire-ice.svg",
      models: "CX-5, CX-30, Mazda 6"
    },
    tour: {
      price: 8700,
      size: "205/55 R16",
      index: "94V",
      seasonKey: "season.all",
      img: "img/tire-tour.svg",
      models: "Mazda 3, Mazda 6"
    }
  };

  var i18n = {
    ru: {
      title: "Шины для автомобилей Mazda — MAZDASHINA",
      "nav.home": "Главная<br>страница",
      "nav.p1": "Летние шины<br>Mazda Sport",
      "nav.p2": "Зимние шипованные<br>Mazda Ice",
      "nav.p3": "Всесезонные шины<br>Mazda Tour",
      "nav.contacts": "Наши<br>контакты",
      "nav.reviews": "Слова<br>благодарности",
      "nav.partners": "Информация для<br>партнёров",
      "menu": "Меню",
      brand: "MAZDASHINA",
      tagline: "Подбираем шины, которые держат дорогу так же уверенно, как ваш Mazda.",
      "card.sport": "ЛЕТНИЕ ШИНЫ MAZDA SPORT ДЛЯ АСФАЛЬТА И ТРАССЫ",
      "card.ice": "ЗИМНИЕ ШИПОВАННЫЕ ШИНЫ MAZDA ICE",
      "card.tour": "ВСЕСЕЗОННЫЕ ШИНЫ MAZDA TOUR ДЛЯ ГОРОДА",
      "name.sport": "Летние шины Mazda Sport",
      "name.ice": "Зимние шипованные шины Mazda Ice",
      "name.tour": "Всесезонные шины Mazda Tour",
      "lead.sport": "Асимметричный протектор с широкими продольными канавками отводит воду и держит Mazda в повороте на сухом и мокром асфальте. Усиленная боковина XL рассчитана на нагрузку кроссовера.",
      "lead.ice": "Направленный скандинавский рисунок и 128 шипов работают на укатанном снегу и льду. Подходит для ежедневных поездок на CX-5, CX-30 и Mazda 6 в холодный сезон.",
      "lead.tour": "Один комплект на городской год: летняя жёсткость в тепле и маркировка 3PMSF для снежной каши. Тихий протектор для Mazda 3 и Mazda 6.",
      "season.summer": "Лето",
      "season.winter": "Зима, шип",
      "season.all": "Всесезон",
      size: "Размер",
      load: "Индекс",
      season: "Сезон",
      fit: "Подходит для",
      compound: "Смесь протектора: силика и функциональные полимеры. Каркас — два слоя полиэстера, борт усилен.",
      pack: "Продаём поштучно. Для оси рекомендуем одинаковую модель, для автомобиля — комплект из 4 шин.",
      priceLine: "Стоимость одной шины",
      rub: "₽",
      passport: "Технический паспорт",
      buy: "Купить<br>шины",
      "order.title": "Оформление заказа",
      fio: "Ваше ФИО:",
      fioPh: "Введите имя, фамилию и отчество",
      phone: "Ваш номер телефона:",
      phonePh: "Ваш номер телефона",
      email: "Адрес email:",
      emailPh: "На этот адрес придёт подтверждение заказа",
      qty: "Количество товара",
      sum: "Сумма заказа (руб.)",
      pickup: "Наш адрес, где забрать товар:",
      address: "115280, Россия, г. Москва, ул. Автозаводская, 23, стр. 8",
      delivery: "Либо отправим транспортной компанией. Стоимость доставки уточнит менеджер.",
      pay: "Купить шины",
      payNote: "Оплата при получении или по счёту. Карты МИР, Visa, Mastercard принимает менеджер после подтверждения наличия.",
      errEmail: "Некорректный e-mail. Проверьте адрес.",
      errPhone: "Укажите телефон, чтобы менеджер подтвердил заказ.",
      errName: "Укажите ФИО.",
      errQty: "Количество — от 1 до 8 шин.",
      thanks: "Заявка принята",
      thanksText: "Мы сохранили заказ в этом браузере и перезвоним, чтобы подтвердить наличие и способ получения.",
      another: "Выбрать другие шины",
      contactsTitle: "Наши контакты",
      hoursTitle: "Часы работы (отдел продаж)",
      hours: "Понедельник — пятница, 9:00–20:00<br>Суббота, 10:00–18:00<br>Воскресенье — выходной",
      legalTitle: "Юридический адрес",
      legal: "115280, Россия, г. Москва, ул. Автозаводская, 23, стр. 8",
      inn: "ИНН",
      kpp: "КПП",
      ogrn: "ОГРН",
      sales: "Отдел продаж",
      phoneNum: "+7 (495) 000-00-00",
      mail: "hello@mazda-shina.ru",
      cookie: "Политика использования файлов cookie",
      offer: "Публичная оферта",
      privacy: "Политика конфиденциальности",
      consent: "Согласие на обработку персональных данных",
      coopTitle: "Приглашаем к сотрудничеству:",
      coop: "дилеров Mazda,<br>шиномонтажные центры,<br>станции техобслуживания,<br>оптовые компании,<br>таксопарки и каршеринг,<br>автосалоны,<br>региональных представителей",
      partnersTitle: "Информация для партнёров",
      partnersLead: "Приглашаем к сотрудничеству дилеров Mazda, шиномонтажные центры, станции техобслуживания, оптовые компании, таксопарки, каршеринг, автосалоны и региональных представителей. Отгружаем комплекты под склад и под заказ клиента, помогаем с подбором размеров под конкретные модели.",
      reviewBtn: "Оставить отзыв",
      "review.title": "Оставить свой отзыв",
      "review.name": "Ваше имя",
      "review.text": "Текст отзыва",
      "review.namePh": "Ваше имя",
      "review.textPh": "Текст отзыва",
      "review.send": "Отправить",
      "review.close": "Закрыть",
      r1n: "Андрей",
      r1t: "Поставил Sport на Mazda 6. На мокрой МКАД машину перестало тянуть наружу в лужах, шум на уровне штатных.",
      r2n: "Марина",
      r2t: "Брала Ice на CX-5 перед поездкой в область. По укатанному двору идёт ровно, шипы на асфальте слышно, но это ожидаемо.",
      r3n: "Игорь",
      r3t: "Tour стоит на Mazda 3 второй сезон. Для города хватает, на трассе в ливень всё же спокойнее на летних.",
      r4n: "Ольга",
      r4t: "Забрала комплект самовывозом в тот же день. По размеру подсказали именно под мою комплектацию, а не «примерно R16»."
    },
    en: {
      title: "Tires for Mazda cars — MAZDASHINA",
      "nav.home": "Home<br>page",
      "nav.p1": "Summer tires<br>Mazda Sport",
      "nav.p2": "Studded winter<br>Mazda Ice",
      "nav.p3": "All-season tires<br>Mazda Tour",
      "nav.contacts": "Our<br>contacts",
      "nav.reviews": "Words of<br>thanks",
      "nav.partners": "Information for<br>partners",
      menu: "Menu",
      brand: "MAZDASHINA",
      tagline: "Tires that hold the road with the same confidence as your Mazda.",
      "card.sport": "MAZDA SPORT SUMMER TIRES FOR ASPHALT AND HIGHWAY",
      "card.ice": "MAZDA ICE STUDDED WINTER TIRES",
      "card.tour": "MAZDA TOUR ALL-SEASON CITY TIRES",
      "name.sport": "Mazda Sport summer tires",
      "name.ice": "Mazda Ice studded winter tires",
      "name.tour": "Mazda Tour all-season tires",
      "lead.sport": "An asymmetric tread with wide longitudinal grooves clears water and keeps a Mazda planted in corners on dry and wet asphalt. The XL sidewall is built for crossover loads.",
      "lead.ice": "A directional Nordic pattern and 128 studs work on packed snow and ice. Made for daily driving in a CX-5, CX-30, or Mazda 6 through the cold season.",
      "lead.tour": "One set for a city year: summer stiffness in the heat and a 3PMSF mark for slush. A quiet tread for Mazda 3 and Mazda 6.",
      "season.summer": "Summer",
      "season.winter": "Winter, studded",
      "season.all": "All-season",
      size: "Size",
      load: "Index",
      season: "Season",
      fit: "Fits",
      compound: "Tread compound: silica and functional polymers. Carcass: two polyester plies, reinforced bead.",
      pack: "Sold per tire. Match the model on one axle and fit a set of four on the car.",
      priceLine: "Price per tire",
      rub: "RUB",
      passport: "Specification sheet",
      buy: "Buy<br>tires",
      "order.title": "Checkout",
      fio: "Full name:",
      fioPh: "Enter your full name",
      phone: "Phone number:",
      phonePh: "Your phone number",
      email: "Email:",
      emailPh: "Order confirmation will be sent here",
      qty: "Quantity",
      sum: "Order total (RUB)",
      pickup: "Pickup address:",
      address: "23 Avtozavodskaya st., bldg 8, Moscow, 115280, Russia",
      delivery: "Or we ship by a freight company. A manager will confirm the delivery cost.",
      pay: "Buy tires",
      payNote: "Pay on pickup or by invoice. A manager accepts MIR, Visa, and Mastercard after confirming stock.",
      errEmail: "That email looks incorrect. Please check it.",
      errPhone: "Add a phone number so we can confirm the order.",
      errName: "Please enter your name.",
      errQty: "Quantity must be from 1 to 8 tires.",
      thanks: "Request received",
      thanksText: "The order is saved in this browser. We will call to confirm stock and pickup or delivery.",
      another: "Choose other tires",
      contactsTitle: "Contacts",
      hoursTitle: "Sales hours",
      hours: "Monday–Friday, 9:00–20:00<br>Saturday, 10:00–18:00<br>Sunday — closed",
      legalTitle: "Registered address",
      legal: "23 Avtozavodskaya st., bldg 8, Moscow, 115280, Russia",
      inn: "Tax ID",
      kpp: "KPP",
      ogrn: "OGRN",
      sales: "Sales",
      phoneNum: "+7 (495) 000-00-00",
      mail: "hello@mazda-shina.ru",
      cookie: "Cookie policy",
      offer: "Public offer",
      privacy: "Privacy policy",
      consent: "Personal data consent",
      coopTitle: "We are looking for:",
      coop: "Mazda dealers,<br>tire shops,<br>service stations,<br>wholesalers,<br>taxi fleets and car sharing,<br>showrooms,<br>regional representatives",
      partnersTitle: "Information for partners",
      partnersLead: "We work with Mazda dealers, tire shops, service stations, wholesalers, taxi fleets, car sharing, showrooms, and regional representatives. Sets ship for stock or for a specific customer, with sizes matched to the model.",
      reviewBtn: "Leave a review",
      "review.title": "Leave a review",
      "review.name": "Your name",
      "review.text": "Review",
      "review.namePh": "Your name",
      "review.textPh": "Your review",
      "review.send": "Send",
      "review.close": "Close",
      r1n: "Andrey",
      r1t: "Fitted Sport on a Mazda 6. On a wet ring road the car stopped drifting out of puddles, and the noise is close to the original tires.",
      r2n: "Marina",
      r2t: "Bought Ice for a CX-5 before a trip out of town. It tracks packed snow in the yard. You can hear the studs on asphalt, which is expected.",
      r3n: "Igor",
      r3t: "Tour has been on my Mazda 3 for a second season. Fine in the city; in heavy highway rain I still prefer summer tires.",
      r4n: "Olga",
      r4t: "Picked up a set the same day. They matched the size to my trim instead of a vague R16."
    }
  };

  var lang = localStorage.getItem("mazdashina-lang") === "en" ? "en" : "ru";
  var view = "home";
  var currentId = "sport";
  var qty = 4;
  var reviews = loadReviews();

  var panel = document.getElementById("panel");
  var nav = document.getElementById("nav");
  var topbar = document.querySelector(".topbar");
  var menuBtn = document.getElementById("menu-btn");
  var langWrap = document.querySelector(".lang");
  var modal = document.getElementById("review-modal");

  function t(key) {
    return (i18n[lang] && i18n[lang][key]) || key;
  }

  function money(n) {
    return n.toLocaleString(lang === "en" ? "en-US" : "ru-RU");
  }

  function loadReviews() {
    try {
      var extra = JSON.parse(localStorage.getItem("mazdashina-reviews") || "[]");
      return Array.isArray(extra) ? extra : [];
    } catch (e) {
      return [];
    }
  }

  function applyI18n() {
    document.documentElement.lang = lang === "en" ? "en" : "ru";
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.placeholder = t(el.getAttribute("data-i18n-placeholder"));
    });
    document.getElementById("lang-flag").textContent = lang === "en" ? "EN" : "RU";
    menuBtn.setAttribute("aria-label", t("menu"));
  }

  function socials() {
    return (
      '<div class="socials">' +
      iconLink("https://t.me/mazdashina", "Telegram", telegram()) +
      iconLink("https://wa.me/74951284590", "WhatsApp", whatsapp()) +
      iconLink("mailto:hello@mazda-shina.ru", "Email", mailIcon()) +
      iconLink("https://vk.com", "VK", vk()) +
      iconLink("tel:+74951284590", "Phone", phoneIcon()) +
      "</div>"
    );
  }

  function iconLink(href, label, svg) {
    return '<a href="' + href + '" target="_blank" rel="noopener" aria-label="' + label + '">' + svg + "</a>";
  }

  function telegram() {
    return '<svg viewBox="0 0 24 24"><path d="M21 4 3.8 10.7c-1.2.5-1.2 1.2-.2 1.5l4.4 1.4 10.2-6.4c.5-.3.9-.1.6.2l-8.3 7.5-.3 4.6c.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.5.2 1.7-.8L22.6 5.4c.3-1.2-.4-1.8-1.6-1.4z"/></svg>';
  }
  function whatsapp() {
    return '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3zm5.2 12.7c-.2.6-1.2 1.1-1.7 1.2-.4.1-.9.1-1.5-.1-.3-.1-.8-.3-1.3-.5-2.3-1-3.8-3.4-3.9-3.5-.1-.2-1-1.3-1-2.5s.6-1.8.9-2c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .5.4.2.6.7 2 .7 2.1.1.2 0 .3-.1.5l-.3.4c-.1.1-.2.3-.1.5.2.3.7 1.2 1.5 1.9.9.8 1.7 1.1 2 .1.2-.1.4-.2.6-.1l1.4.7c.2.1.4.2.4.3.1.2.1.8-.1 1.2z"/></svg>';
  }
  function mailIcon() {
    return '<svg viewBox="0 0 24 24"><path d="M3 6h18v12H3V6zm2 2v.2l7 4.4 7-4.4V8H5zm14 8V10l-7 4.4L5 10v6h14z"/></svg>';
  }
  function vk() {
    return '<svg viewBox="0 0 24 24"><path d="M4 7h2.4s.2 3.4 2.6 4.6V7h2.3v2.8c1.2-.2 2.4-2.8 2.4-2.8H16s.2 3.2-2.2 5.1c2.1.6 2.6 2.2 2.6 2.2h-2.5s-.3-1.2-1.6-2.1V17h-2.3v-3.2C8.4 15.2 6.2 17 6.2 17H4s2.4-2.2 3.8-5.2C6.4 10.2 4 7 4 7z"/></svg>';
  }
  function phoneIcon() {
    return '<svg viewBox="0 0 24 24"><path d="M7 3h3l1.5 4-2 1.2a12 12 0 0 0 6.3 6.3L17 12.5 21 14v3c0 1-1 2-2 2C10 19 5 14 5 5c0-1 1-2 2-2z"/></svg>';
  }

  function home() {
    return (
      '<div class="brand"><img src="img/logo.svg" alt=""><h1>' + t("brand") + "</h1>" +
      '<p class="tagline">' + t("tagline") + "</p></div>" +
      '<div class="products">' +
      card("sport") + card("ice") + card("tour") +
      "</div>" + socials()
    );
  }

  function card(id) {
    return (
      '<a class="product-card" href="#product-' + id + '" data-go="product" data-id="' + id + '">' +
      '<img src="' + products[id].img + '" alt="">' +
      "<h2>" + t("card." + id) + "</h2></a>"
    );
  }

  function productView(id) {
    var p = products[id];
    return (
      '<article class="sheet product-layout">' +
      '<img class="shot" src="' + p.img + '" alt="">' +
      "<div><div class=\"kicker\">MAZDASHINA</div><h2>" + t("name." + id) + "</h2>" +
      '<a class="passport" href="doc/passport.html#' + id + '">' + t("passport") + "</a>" +
      '<ul class="specs"><li><b>' + t("size") + ":</b> " + p.size + "</li>" +
      "<li><b>" + t("load") + ":</b> " + p.index + "</li>" +
      "<li><b>" + t("season") + ":</b> " + t(p.seasonKey) + "</li>" +
      "<li><b>" + t("fit") + ":</b> " + p.models + "</li></ul>" +
      "<p>" + t("lead." + id) + "</p><p>" + t("compound") + "</p><p>" + t("pack") + "</p>" +
      "<p><b>" + t("priceLine") + " " + money(p.price) + " " + t("rub") + ".</b></p>" +
      '<button class="gold-btn" type="button" data-go="order" data-id="' + id + '">' +
      t("buy") + "&nbsp;&nbsp;" + money(p.price) + " " + t("rub") + "</button></div></article>"
    );
  }

  function orderView() {
    var p = products[currentId];
    var sum = p.price * qty;
    return (
      '<form class="order" id="order-form">' +
      "<h2>" + t("order.title") + "</h2>" +
      "<p style=\"text-align:center\">" + t("name." + currentId) + " · " + p.size + "</p>" +
      field("fio", "text", "name", t("fioPh"), true) +
      field("phone", "tel", "phone", t("phonePh"), true) +
      field("email", "email", "email", t("emailPh"), true) +
      '<div class="row2">' +
      '<label class="field"><span>' + t("qty") + '</span><input id="qty" name="qty" type="number" min="1" max="8" value="' + qty + '"></label>' +
      '<label class="field"><span>' + t("sum") + '</span><input id="sum" readonly value="' + money(sum) + '"></label>' +
      "</div>" +
      '<a class="pickup" href="https://yandex.ru/maps/?text=' + encodeURIComponent("Москва, Автозаводская 23") + '" target="_blank" rel="noopener"><b>' +
      t("pickup") + "</b><br>" + t("address") + "<small>" + t("delivery") + "</small></a>" +
      '<p class="form-error" id="form-error"></p>' +
      '<button class="gold-btn" type="submit">' + t("pay") + "</button>" +
      '<p class="cards">' + t("payNote") + "</p></form>"
    );
  }

  function field(labelKey, type, name, placeholder, required) {
    return (
      '<label class="field"><span>' + t(labelKey) + "</span>" +
      '<input name="' + name + '" type="' + type + '" placeholder="' + placeholder + '"' +
      (required ? " required" : "") + "></label>"
    );
  }

  function thanks() {
    var order = {};
    try { order = JSON.parse(sessionStorage.getItem("mazdashina-order") || "{}"); } catch (e) {}
    return (
      '<div class="success sheet"><h2>' + t("thanks") + "</h2><p>" + t("thanksText") + "</p>" +
      (order.name ? "<p><b>" + escapeHtml(order.name) + "</b><br>" + escapeHtml(order.product) + "<br>" +
      escapeHtml(String(order.qty)) + " × " + money(order.price) + " = " + money(order.sum) + " " + t("rub") + "</p>" : "") +
      '<a class="gold-btn" href="#home" data-go="home">' + t("another") + "</a></div>"
    );
  }

  function contacts() {
    return (
      '<div class="sheet">' + socials() +
      '<div class="contacts-head"><h2>' + t("contactsTitle") + "</h2>" +
      '<a href="https://yandex.ru/maps/?text=' + encodeURIComponent("Москва, Автозаводская 23") + '" target="_blank" rel="noopener"><b>' +
      t("pickup") + "</b><br>" + t("address") + "</a></div>" +
      '<div class="contacts-grid"><div><b>' + t("hoursTitle") + "</b><p>" + t("hours") + "</p><b>" +
      t("legalTitle") + "</b><p>" + t("legal") + "</p><p><b>" + t("inn") + ":</b> 9703124450<br><b>" +
      t("kpp") + ":</b> 770301001<br><b>" + t("ogrn") + ":</b> 1237700455120</p></div>" +
      '<div><b>' + t("sales") + "</b><p>" + t("phoneNum") + '<br><a href="mailto:' + t("mail") + '">' + t("mail") + "</a></p>" +
      '<p class="fine"><a href="doc/cookie.html">' + t("cookie") + "</a><br><a href=\"doc/oferta.html\">" + t("offer") +
      "</a><br><a href=\"doc/privacy.html\">" + t("privacy") + "</a><br><a href=\"doc/consent.html\">" + t("consent") + "</a></p></div>" +
      "<div><b>" + t("coopTitle") + "</b><p>" + t("coop") + "</p></div></div></div>"
    );
  }

  function reviewsView() {
    var builtin = ["r1", "r2", "r3", "r4"].map(function (id) {
      return '<article class="review"><strong>' + t(id + "n") + "</strong><p>" + t(id + "t") + "</p></article>";
    }).join("");
    var extra = reviews.map(function (r) {
      return '<article class="review"><strong>' + escapeHtml(r.name) + "</strong><p>" + escapeHtml(r.text) + "</p></article>";
    }).join("");
    return (
      '<div class="reviews"><button class="gold-btn" type="button" id="open-review">' + t("reviewBtn") + "</button>" +
      extra + builtin + "</div>"
    );
  }

  function partners() {
    return (
      '<div class="sheet"><h2 class="center-title">' + t("partnersTitle") + "</h2><p>" + t("partnersLead") + "</p>" +
      '<iframe class="map" title="map" src="https://yandex.ru/map-widget/v1/?ll=37.6547%2C55.7068&z=16&pt=37.6547,55.7068,pm2rdm&l=map"></iframe></div>'
    );
  }

  function render() {
    applyI18n();
    var html = home();
    if (view === "product") html = productView(currentId);
    if (view === "order") html = orderView();
    if (view === "thanks") html = thanks();
    if (view === "contacts") html = contacts();
    if (view === "reviews") html = reviewsView();
    if (view === "partners") html = partners();
    panel.innerHTML = html;
    panel.scrollTop = 0;
    var active = view === "product" ? currentId : view;
    document.querySelectorAll(".nav > a").forEach(function (a) {
      var go = a.getAttribute("data-go");
      var id = a.getAttribute("data-id");
      var on = (go === "product" && view === "product" && id === currentId) || (go === view && go !== "product");
      a.classList.toggle("active", on);
    });
    if (view === "order") bindOrder();
    var open = document.getElementById("open-review");
    if (open) open.addEventListener("click", function () { modal.hidden = false; });
  }

  function bindOrder() {
    var form = document.getElementById("order-form");
    var qtyInput = document.getElementById("qty");
    var sumInput = document.getElementById("sum");
    var error = document.getElementById("form-error");
    function update() {
      var n = parseInt(qtyInput.value, 10);
      if (!n || n < 1) n = 1;
      qty = n;
      sumInput.value = money(products[currentId].price * n);
    }
    qtyInput.addEventListener("input", update);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var phone = String(data.get("phone") || "").trim();
      var email = String(data.get("email") || "").trim();
      var count = parseInt(qtyInput.value, 10);
      if (name.length < 3) return show(t("errName"));
      if (phone.replace(/\D/g, "").length < 10) return show(t("errPhone"));
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return show(t("errEmail"));
      if (!count || count < 1 || count > 8) return show(t("errQty"));
      var order = {
        name: name,
        phone: phone,
        email: email,
        product: t("name." + currentId),
        id: currentId,
        qty: count,
        price: products[currentId].price,
        sum: products[currentId].price * count
      };
      sessionStorage.setItem("mazdashina-order", JSON.stringify(order));
      view = "thanks";
      history.pushState({ view: "thanks", id: currentId }, "", "#thanks");
      render();
      function show(msg) { error.textContent = msg; }
    });
    function show(msg) { error.textContent = msg; }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function go(next, id) {
    if (id && products[id]) currentId = id;
    if (next === "order") qty = 4;
    view = next;
    topbar.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    langWrap.classList.remove("open");
    var hash = next === "home" ? "#home" : next === "product" ? "#product-" + currentId : "#" + next;
    if (location.hash !== hash) history.pushState({ view: next, id: currentId }, "", hash);
    render();
  }

  document.body.addEventListener("click", function (e) {
    var link = e.target.closest("[data-go]");
    if (!link) return;
    e.preventDefault();
    go(link.getAttribute("data-go"), link.getAttribute("data-id"));
  });

  menuBtn.addEventListener("click", function () {
    var open = topbar.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.getElementById("lang-btn").addEventListener("click", function () {
    var open = langWrap.classList.toggle("open");
    this.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.getElementById("lang-menu").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-lang]");
    if (!btn) return;
    lang = btn.getAttribute("data-lang") === "en" ? "en" : "ru";
    localStorage.setItem("mazdashina-lang", lang);
    langWrap.classList.remove("open");
    render();
  });

  document.getElementById("review-close").addEventListener("click", function () {
    modal.hidden = true;
  });
  modal.addEventListener("click", function (e) {
    if (e.target === modal) modal.hidden = true;
  });
  document.getElementById("review-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(e.target);
    var name = String(data.get("name") || "").trim();
    var text = String(data.get("text") || "").trim();
    if (!name || !text) return;
    reviews.unshift({ name: name, text: text });
    localStorage.setItem("mazdashina-reviews", JSON.stringify(reviews.slice(0, 20)));
    e.target.reset();
    modal.hidden = true;
    view = "reviews";
    render();
  });

  window.addEventListener("popstate", readHash);
  readHash();

  function readHash() {
    var hash = (location.hash || "#home").replace("#", "");
    if (hash.indexOf("product-") === 0 && products[hash.slice(8)]) {
      view = "product";
      currentId = hash.slice(8);
    } else if (["contacts", "reviews", "partners", "order", "thanks"].indexOf(hash) >= 0) {
      view = hash;
    } else {
      view = "home";
    }
    render();
  }
})();
