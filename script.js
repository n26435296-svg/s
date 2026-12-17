(() => {
  'use strict';

  const PRODUCTS = [
    {
      id: 'nike-air-max-90',
      brand: 'Nike',
      name: 'Nike Air Max 90',
      price: 1150000,
      oldPrice: 1390000,
      isNew: true,
      sizes: [40, 41, 42, 43, 44],
      image: 'https://picsum.photos/seed/nike-airmax90/800/600',
      desc: {
        uz: 'Kundalik yurish va sport uchun klassik amortizatsiyaga ega original model.',
        en: 'Classic everyday sneaker with responsive Air cushioning.',
        ru: 'Классическая модель с амортизацией Air на каждый день.'
      }
    },
    {
      id: 'adidas-ultraboost-light',
      brand: 'Adidas',
      name: 'Adidas Ultraboost Light',
      price: 1450000,
      oldPrice: null,
      isNew: true,
      sizes: [39, 40, 41, 42, 43],
      image: 'https://picsum.photos/seed/adidas-ultraboost/800/600',
      desc: {
        uz: 'Yugurish uchun o‘ta yengil va nafas oluvchi taglikka ega krossovka.',
        en: 'Ultra-light running shoe built with responsive Boost foam.',
        ru: 'Сверхлёгкие беговые кроссовки с пеной Boost.'
      }
    },
    {
      id: 'nb-574-classic',
      brand: 'New Balance',
      name: 'New Balance 574 Core',
      price: 980000,
      oldPrice: 1180000,
      isNew: false,
      sizes: [40, 41, 42, 43, 44, 45],
      image: 'https://picsum.photos/seed/nb-574-core/800/600',
      desc: {
        uz: 'Zamsh va to‘rli material uyg‘unligi, har qanday kiyim uslubiga mos.',
        en: 'Suede and mesh silhouette designed for versatile daily comfort.',
        ru: 'Замша и сетка — универсальный силуэт для города.'
      }
    },
    {
      id: 'puma-rs-x',
      brand: 'Puma',
      name: 'Puma RS-X Efekt',
      price: 850000,
      oldPrice: 1050000,
      isNew: false,
      sizes: [39, 40, 42, 43],
      image: 'https://picsum.photos/seed/puma-rsx/800/600',
      desc: {
        uz: 'Zamonaviy massiv taglik va mustahkam ustki qismga ega shahar modeli.',
        en: 'Bold chunky sole street sneaker with durable upper.',
        ru: 'Городская модель с массивной подошвой и прочным верхом.'
      }
    },
    {
      id: 'nike-dunk-low',
      brand: 'Nike',
      name: 'Nike Dunk Low Retro',
      price: 1290000,
      oldPrice: null,
      isNew: true,
      sizes: [40, 41, 42, 43, 44],
      image: 'https://picsum.photos/seed/nike-dunk-low/800/600',
      desc: {
        uz: 'Tabiiy charm ustki qism va qulay tekis taglikka ega mashhur model.',
        en: 'Iconic leather upper with classic court-inspired flat sole.',
        ru: 'Культовая модель из натуральной кожи с классической подошвой.'
      }
    },
    {
      id: 'adidas-samba-og',
      brand: 'Adidas',
      name: 'Adidas Samba OG',
      price: 1090000,
      oldPrice: 1250000,
      isNew: false,
      sizes: [39, 40, 41, 42],
      image: 'https://picsum.photos/seed/adidas-samba/800/600',
      desc: {
        uz: 'Minimalistik dizayn va rezina taglikka ega abadiy klassika.',
        en: 'Timeless minimalist classic with gum rubber outsole.',
        ru: 'Вечная классика с минималистичным дизайном и каучуковой подошвой.'
      }
    }
  ];

  const I18N = {
    uz: {
      brandName: "Krossovka do'koni",
      navHome: 'Bosh sahifa',
      navCatalog: 'Katalog',
      navCart: 'Savatcha',
      navContact: 'Aloqa',
      heroTitle: 'Qadam tashlang — uslub va qulaylik bilan',
      heroSubtitle: "Mashhur brendlarning original krossovkalari, aniq o'lcham jadvali va mavsumiy chegirmalar bir joyda.",
      heroCta: 'Buyurtma berish',
      heroSale: "Chegirmalarni ko'rish",
      featuresTitle: 'Nima uchun aynan biz?',
      featuresSubtitle: 'Har bir buyurtma uchun kafolatlangan sifat va tezkor xizmat.',
      feat1Title: '100% original mahsulot',
      feat1Desc: "Har bir juft krossovka rasmiy yetkazib beruvchilardan olinadi va sifat nazoratidan o'tadi.",
      feat2Title: "Aniq o'lcham jadvali",
      feat2Desc: "Oyoq uzunligingizga qarab EU, US va CM o'lchamlarini xatosiz tanlashingiz mumkin.",
      feat3Title: 'Tezkor yetkazib berish',
      feat3Desc: "Toshkent bo'ylab 24 soat ichida, viloyatlarga esa 2–3 ish kunida yetkazamiz.",
      faqTitle: "Ko'p beriladigan savollar",
      faq1Q: "O'lcham to'g'ri kelmasa almashtirib bera olasizmi?",
      faq1A: "Ha, mahsulot kiyilmagan va qutisi butun bo'lsa, 14 kun ichida boshqa o'lchamga bepul almashtirib beramiz.",
      faq2Q: "To'lovni qanday usullarda amalga oshirish mumkin?",
      faq2A: 'Buyurtma qabul qilinganda naqd pul, Humo, Uzcard, Click va Payme orqali.',
      faq3Q: 'Yetkazib berish qancha vaqt oladi?',
      faq3A: "Toshkentda 24 soat ichida, viloyatlarga 2–3 ish kunida yetkaziladi.",
      faq4Q: 'Chegirmadagi krossovkalar ham originalmi?',
      faq4A: "Albatta. Chegirmalar o'tgan mavsum kolleksiyalari yoki oxirgi o'lchamlar uchun beriladi.",
      faq5Q: 'Buyurtmani qanday kuzatishim mumkin?',
      faq5A: "Menejerimiz siz bilan bog'lanadi va kuryer vaqti haqida xabar beradi.",
      contactFormTitle: 'Savolingiz bormi? Bizga yozing',
      contactFormSubtitle: "Ma'lumotlaringizni qoldiring, 15 daqiqa ichida bog'lanamiz.",
      labelName: 'Ismingiz',
      labelPhone: 'Telefon raqamingiz',
      labelMessage: 'Xabar',
      labelAddress: 'Manzil',
      labelHours: 'Ish vaqti',
      hoursText: 'Har kuni: 09:00 – 21:00',
      labelPhoneShort: 'Telefon',
      btnSend: 'Yuborish',
      locationTitle: 'Bizning manzil',
      footerTagline: 'Ishonchli brendlar va qulay xarid.',
      footerMenu: "Bo'limlar",
      catalogTitle: 'Krossovkalar katalogi',
      catalogSubtitle: "Brend, narx va chegirma bo'yicha saralab o'zingizga mos modelni tanlang.",
      filterCategoryLabel: 'Toifa',
      filterPriceLabel: 'Maksimal narx',
      sortLabel: 'Saralash',
      searchLabel: 'Qidirish',
      optAll: 'Barchasi',
      optSale: 'Chegirmadagilar',
      optFav: 'Sevimlilar',
      optAnyPrice: 'Chegarasiz',
      sortNewest: 'Yangilari birinchi',
      sortAsc: 'Arzonidan qimmatiga',
      sortDesc: 'Qimmatidan arzoniga',
      btnAddToCart: "Savatchaga qo'shish",
      btnDetails: 'Batafsil',
      sizeChartTitle: "O'lcham jadvali",
      cartTitle: 'Savatcha va buyurtma',
      orderSummaryTitle: 'Buyurtmani rasmiylashtirish',
      totalLabel: 'Jami summa:',
      btnConfirmOrder: 'Buyurtmani tasdiqlash',
      contactPageTitle: "Biz bilan bog'laning",
      toastAdded: "Savatchaga qo'shildi",
      emptyCart: "Savatchangiz bo'sh. Katalogdan krossovka tanlang.",
      thankYouContact: 'Rahmat! Xabaringiz qabul qilindi, tez orada bog‘lanamiz.',
      thankYouOrder: 'Rahmat! Buyurtmangiz qabul qilindi. Operatorimiz siz bilan bog‘lanadi.',
      currency: "so'm",
      sizeLabel: "O'lcham"
    },
    en: {
      brandName: 'Sneaker Store',
      navHome: 'Home',
      navCatalog: 'Catalog',
      navCart: 'Cart',
      navContact: 'Contact',
      heroTitle: 'Step forward with style and comfort',
      heroSubtitle: 'Original sneakers from leading brands, accurate size charts, and seasonal discounts.',
      heroCta: 'Order Now',
      heroSale: 'View Discounts',
      featuresTitle: 'Why choose us?',
      featuresSubtitle: 'Guaranteed authenticity and fast delivery for every order.',
      feat1Title: '100% Authentic',
      feat1Desc: 'Every pair is sourced from official suppliers and inspected for quality.',
      feat2Title: 'Accurate Size Chart',
      feat2Desc: 'Choose EU, US, and CM sizes confidently based on foot length.',
      feat3Title: 'Fast Delivery',
      feat3Desc: '24-hour delivery in Tashkent and 2–3 business days nationwide.',
      faqTitle: 'Frequently Asked Questions',
      faq1Q: 'Can I exchange the size if it does not fit?',
      faq1A: 'Yes, free size exchange within 14 days if unworn and in original box.',
      faq2Q: 'What payment methods are accepted?',
      faq2A: 'Cash on delivery, Humo, Uzcard, Click, and Payme.',
      faq3Q: 'How long does shipping take?',
      faq3A: 'Within 24 hours in Tashkent and 2–3 business days to regions.',
      faq4Q: 'Are discounted sneakers also original?',
      faq4A: 'Yes, discounts apply to previous seasons or last remaining sizes.',
      faq5Q: 'How can I track my order?',
      faq5A: 'Our manager will confirm your order and notify you of the courier time.',
      contactFormTitle: 'Have a question? Write to us',
      contactFormSubtitle: 'Leave your details and we will reply within 15 minutes.',
      labelName: 'Your Name',
      labelPhone: 'Phone Number',
      labelMessage: 'Message',
      labelAddress: 'Address',
      labelHours: 'Working Hours',
      hoursText: 'Daily: 09:00 – 21:00',
      labelPhoneShort: 'Phone',
      btnSend: 'Send',
      locationTitle: 'Our Location',
      footerTagline: 'Trusted brands and effortless shopping.',
      footerMenu: 'Pages',
      catalogTitle: 'Sneaker Catalog',
      catalogSubtitle: 'Filter by brand, price, or discounts to find your pair.',
      filterCategoryLabel: 'Category',
      filterPriceLabel: 'Max Price',
      sortLabel: 'Sort by',
      searchLabel: 'Search',
      optAll: 'All',
      optSale: 'On Sale',
      optFav: 'Favorites',
      optAnyPrice: 'Any price',
      sortNewest: 'Newest first',
      sortAsc: 'Price: Low to High',
      sortDesc: 'Price: High to Low',
      btnAddToCart: 'Add to Cart',
      btnDetails: 'Details',
      sizeChartTitle: 'Size Chart',
      cartTitle: 'Cart & Checkout',
      orderSummaryTitle: 'Order Summary',
      totalLabel: 'Total:',
      btnConfirmOrder: 'Confirm Order',
      contactPageTitle: 'Contact Us',
      toastAdded: 'Added to cart',
      emptyCart: 'Your cart is empty. Browse the catalog to add sneakers.',
      thankYouContact: 'Thank you! Your message has been received.',
      thankYouOrder: 'Thank you! Your order is confirmed. We will contact you shortly.',
      currency: 'UZS',
      sizeLabel: 'Size'
    },
    ru: {
      brandName: 'Магазин кроссовок',
      navHome: 'Главная',
      navCatalog: 'Каталог',
      navCart: 'Корзина',
      navContact: 'Контакты',
      heroTitle: 'Шагайте вперёд со стилем и комфортом',
      heroSubtitle: 'Оригинальные кроссовки известных брендов, точная таблица размеров и скидки.',
      heroCta: 'Оформить заказ',
      heroSale: 'Смотреть скидки',
      featuresTitle: 'Почему выбирают нас?',
      featuresSubtitle: 'Гарантия подлинности и быстрая доставка для каждого заказа.',
      feat1Title: '100% оригинал',
      feat1Desc: 'Каждая пара поступает от официальных поставщиков и проходит проверку.',
      feat2Title: 'Точная таблица размеров',
      feat2Desc: 'Подбирайте размеры EU, US и CM без ошибок по длине стопы.',
      feat3Title: 'Быстрая доставка',
      feat3Desc: 'По Ташкенту за 24 часа, по регионам за 2–3 рабочих дня.',
      faqTitle: 'Часто задаваемые вопросы',
      faq1Q: 'Можно ли обменять размер, если не подошёл?',
      faq1A: 'Да, бесплатный обмен в течение 14 дней при сохранении товарного вида.',
      faq2Q: 'Какие способы оплаты доступны?',
      faq2A: 'Наличными курьеру, а также Humo, Uzcard, Click и Payme.',
      faq3Q: 'Сколько длится доставка?',
      faq3A: 'В Ташкенте до 24 часов, по областям 2–3 рабочих дня.',
      faq4Q: 'Кроссовки со скидкой тоже оригинальные?',
      faq4A: 'Да, скидки действуют на прошлые коллекции и последние размеры.',
      faq5Q: 'Как отследить заказ?',
      faq5A: 'Менеджер подтвердит заказ и сообщит время прибытия курьера.',
      contactFormTitle: 'Есть вопрос? Напишите нам',
      contactFormSubtitle: 'Оставьте контакты, мы ответим в течение 15 минут.',
      labelName: 'Ваше имя',
      labelPhone: 'Телефон',
      labelMessage: 'Сообщение',
      labelAddress: 'Адрес',
      labelHours: 'Режим работы',
      hoursText: 'Ежедневно: 09:00 – 21:00',
      labelPhoneShort: 'Телефон',
      btnSend: 'Отправить',
      locationTitle: 'Наш адрес',
      footerTagline: 'Проверенные бренды и удобный заказ.',
      footerMenu: 'Разделы',
      catalogTitle: 'Каталог кроссовок',
      catalogSubtitle: 'Фильтруйте по бренду, цене и скидкам.',
      filterCategoryLabel: 'Категория',
      filterPriceLabel: 'Макс. цена',
      sortLabel: 'Сортировка',
      searchLabel: 'Поиск',
      optAll: 'Все',
      optSale: 'Со скидкой',
      optFav: 'Избранное',
      optAnyPrice: 'Без ограничений',
      sortNewest: 'Сначала новые',
      sortAsc: 'Сначала дешёвые',
      sortDesc: 'Сначала дорогие',
      btnAddToCart: 'В корзину',
      btnDetails: 'Подробнее',
      sizeChartTitle: 'Таблица размеров',
      cartTitle: 'Корзина и заказ',
      orderSummaryTitle: 'Оформление заказа',
      totalLabel: 'Итого:',
      btnConfirmOrder: 'Подтвердить заказ',
      contactPageTitle: 'Свяжитесь с нами',
      toastAdded: 'Добавлено в корзину',
      emptyCart: 'Корзина пуста. Выберите кроссовки в каталоге.',
      thankYouContact: 'Спасибо! Ваше сообщение принято.',
      thankYouOrder: 'Спасибо! Заказ принят, менеджер скоро свяжется с вами.',
      currency: 'сум',
      sizeLabel: 'Размер'
    }
  };

  function getLang() {
    return localStorage.getItem('ks_lang') || 'uz';
  }

  function t(key) {
    const lang = getLang();
    return (I18N[lang] && I18N[lang][key]) || I18N.uz[key] || key;
  }

  function formatPrice(num) {
    return `${num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${t('currency')}`;
  }

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem('ks_cart') || '[]');
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem('ks_cart', JSON.stringify(cart));
    updateCartBadge();
  }

  function getFavorites() {
    try {
      return JSON.parse(localStorage.getItem('ks_favs') || '[]');
    } catch {
      return [];
    }
  }

  function toggleFavorite(id) {
    const favs = getFavorites();
    const idx = favs.indexOf(id);
    if (idx === -1) favs.push(id);
    else favs.splice(idx, 1);
    localStorage.setItem('ks_favs', JSON.stringify(favs));
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('is-show'), 2200);
  }

  function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    const totalQty = getCart().reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = totalQty;
  }

  function addToCart(productId, size = 42) {
    const cart = getCart();
    const existing = cart.find(item => item.id === productId && item.size === size);
    if (existing) existing.qty += 1;
    else cart.push({ id: productId, size, qty: 1 });
    saveCart(cart);
    showToast(t('toastAdded'));
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('ks_theme', theme);
  }

  function initTheme() {
    const saved = localStorage.getItem('ks_theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    applyTheme(saved || (prefersLight ? 'light' : 'dark'));

    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        applyTheme(current === 'light' ? 'dark' : 'light');
      });
    }
  }

  function applyTranslations() {
    const lang = getLang();
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang] && I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    const langSelect = document.getElementById('langSelect');
    if (langSelect) langSelect.value = lang;
  }

  function initLanguage() {
    applyTranslations();
    const select = document.getElementById('langSelect');
    if (select) {
      select.addEventListener('change', e => {
        localStorage.setItem('ks_lang', e.target.value);
        applyTranslations();
        renderCatalog();
        renderProductDetail();
        renderCart();
      });
    }
  }

  function initBurger() {
    const burger = document.getElementById('burgerBtn');
    const nav = document.getElementById('navMenu');
    if (!burger || !nav) return;
    burger.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(isOpen));
    });
  }

  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
  }

  function initContactForms() {
    document.querySelectorAll('.js-contact-form').forEach(form => {
      form.addEventListener('submit', e => {
        e.preventDefault();
        let valid = true;
        form.querySelectorAll('[required]').forEach(input => {
          const err = input.nextElementSibling;
          if (!input.value.trim()) {
            valid = false;
            if (err) err.textContent = '!';
          } else if (err) {
            err.textContent = '';
          }
        });
        if (!valid) return;
        const status = form.querySelector('.form-status');
        if (status) {
          status.textContent = t('thankYouContact');
          status.classList.add('is-success');
        }
        form.reset();
      });
    });
  }

  function renderCatalog() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const category = document.getElementById('filterCategory').value;
    const maxPrice = Number(document.getElementById('filterPrice').value);
    const sortBy = document.getElementById('sortBy').value;
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    const favs = getFavorites();
    const lang = getLang();

    let list = PRODUCTS.filter(p => {
      if (category === 'sale' && !p.oldPrice) return false;
      if (category === 'favorites' && !favs.includes(p.id)) return false;
      if (!['all', 'sale', 'favorites'].includes(category) && p.brand !== category) return false;
      if (p.price > maxPrice) return false;
      if (query && !p.name.toLowerCase().includes(query) && !p.brand.toLowerCase().includes(query)) return false;
      return true;
    });

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => Number(b.isNew) - Number(a.isNew));

    grid.innerHTML = list.map(p => {
      const isFav = favs.includes(p.id);
      const discount = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
      return `
        <article class="product-card">
          <div class="product-img-wrap">
            <img src="${p.image}" width="800" height="600" alt="${p.name}">
            ${discount ? `<span class="badge-discount">-${discount}%</span>` : ''}
            <button type="button" class="fav-toggle ${isFav ? 'is-active' : ''}" data-fav-id="${p.id}" aria-label="Sevimlilar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
          </div>
          <div class="product-body">
            <span class="product-meta">${p.brand}</span>
            <h3>${p.name}</h3>
            <p class="product-desc">${p.desc[lang] || p.desc.uz}</p>
            <div class="product-price-row">
              <span class="price-current">${formatPrice(p.price)}</span>
              ${p.oldPrice ? `<span class="price-old">${formatPrice(p.oldPrice)}</span>` : ''}
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-primary btn-sm" data-add-id="${p.id}">${t('btnAddToCart')}</button>
              <a href="product.html?id=${p.id}" class="btn btn-outline btn-sm">${t('btnDetails')}</a>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-add-id]').forEach(btn => {
      btn.addEventListener('click', () => addToCart(btn.getAttribute('data-add-id')));
    });
    grid.querySelectorAll('[data-fav-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        toggleFavorite(btn.getAttribute('data-fav-id'));
        renderCatalog();
      });
    });
  }

  function initCatalogControls() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('filter') === 'sale') {
      document.getElementById('filterCategory').value = 'sale';
    }
    ['filterCategory', 'filterPrice', 'sortBy'].forEach(id => {
      document.getElementById(id).addEventListener('change', renderCatalog);
    });
    document.getElementById('searchInput').addEventListener('input', renderCatalog);
    renderCatalog();
  }

  function renderProductDetail() {
    const container = document.getElementById('productDetailContainer');
    if (!container) return;
    const params = new URLSearchParams(window.location.search);
    const product = PRODUCTS.find(p => p.id === params.get('id')) || PRODUCTS[0];
    const lang = getLang();
    let selectedSize = product.sizes[0];

    container.innerHTML = `
      <div class="product-detail-grid">
        <div class="hero-media">
          <img src="${product.image}" width="800" height="600" alt="${product.name}">
        </div>
        <div class="hero-content">
          <span class="product-meta">${product.brand}</span>
          <h1>${product.name}</h1>
          <p class="hero-text">${product.desc[lang] || product.desc.uz}</p>
          <div class="product-price-row">
            <span class="price-current" style="font-size: 1.6rem;">${formatPrice(product.price)}</span>
            ${product.oldPrice ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>` : ''}
          </div>
          <div>
            <strong>${t('sizeLabel')} (EU):</strong>
            <div class="size-picker" id="sizePicker">
              ${product.sizes.map((s, idx) => `<button type="button" class="size-btn ${idx === 0 ? 'is-selected' : ''}" data-size="${s}">${s}</button>`).join('')}
            </div>
          </div>
          <button type="button" class="btn btn-primary" id="detailAddBtn">${t('btnAddToCart')}</button>
        </div>
      </div>
    `;

    container.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.size-btn').forEach(b => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        selectedSize = Number(btn.getAttribute('data-size'));
      });
    });

    document.getElementById('detailAddBtn').addEventListener('click', () => {
      addToCart(product.id, selectedSize);
    });
  }

  function renderCart() {
    const container = document.getElementById('cartItemsContainer');
    const totalEl = document.getElementById('cartTotalPrice');
    if (!container || !totalEl) return;

    const cart = getCart();
    if (!cart.length) {
      container.innerHTML = `<div class="info-box"><p>${t('emptyCart')}</p></div>`;
      totalEl.textContent = formatPrice(0);
      return;
    }

    let total = 0;
    container.innerHTML = cart.map((item, idx) => {
      const product = PRODUCTS.find(p => p.id === item.id);
      if (!product) return '';
      const sum = product.price * item.qty;
      total += sum;
      return `
        <article class="cart-item">
          <img src="${product.image}" width="90" height="75" alt="${product.name}">
          <div class="cart-item-info">
            <h3>${product.name}</h3>
            <span class="section-subtitle">${t('sizeLabel')}: ${item.size} EU</span>
            <strong>${formatPrice(sum)}</strong>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-dec="${idx}">-</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-inc="${idx}">+</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    totalEl.textContent = formatPrice(total);

    container.querySelectorAll('[data-qty-inc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-qty-inc'));
        cart[i].qty += 1;
        saveCart(cart);
        renderCart();
      });
    });

    container.querySelectorAll('[data-qty-dec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-qty-dec'));
        cart[i].qty -= 1;
        if (cart[i].qty <= 0) cart.splice(i, 1);
        saveCart(cart);
        renderCart();
      });
    });
  }

  function initOrderForm() {
    const form = document.getElementById('orderForm');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!getCart().length) {
        showToast(t('emptyCart'));
        return;
      }
      let valid = true;
      form.querySelectorAll('[required]').forEach(input => {
        const err = input.nextElementSibling;
        if (!input.value.trim()) {
          valid = false;
          if (err) err.textContent = '!';
        } else if (err) {
          err.textContent = '';
        }
      });
      if (!valid) return;
      saveCart([]);
      renderCart();
      form.reset();
      const status = document.getElementById('orderStatus');
      status.textContent = t('thankYouOrder');
      status.classList.add('is-success');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    initTheme();
    initLanguage();
    initBurger();
    updateCartBadge();
    initReveal();
    initContactForms();
    initCatalogControls();
    renderProductDetail();
    renderCart();
    initOrderForm();
  });
})();