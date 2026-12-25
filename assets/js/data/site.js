/* =====================================================================
   site.js — تنظیماتِ کلیِ سایت: برند، منو، شبکه‌های اجتماعی، تماس، اسلایدر
   ---------------------------------------------------------------------
   ⚠️ هر چیزی که با «TODO مالک» علامت خورده، نمونه است و باید با اطلاعاتِ
   واقعیِ نما نگاره دیبا جایگزین شود.
   ===================================================================== */
window.SITE = {
  brand: {
    name: "نما نگاره دیبا",
    nameEn: "Nama Negareh Diba",
    tagline: "تولید فیلم و محتوای رسانه‌ای",
    description: "دیبافیلم مجموعه‌ای مستقل در حوزه فیلم‌سازی و تولید آثار تصویری است که فعالیت خود را از سال ۱۳۹۷ آغاز کرده است.",
    // TODO مالک: فایل لوگو را در assets/img/ بگذارید و نشانی‌اش را اینجا بنویسید (مثلاً "assets/img/logo.svg").
    // تا آن زمان یک نشانِ موقتِ متنی نمایش داده می‌شود.
    logo: "",
  },

  // منوی اصلی. در صفحهٔ اصلی به «anchor» (بخشِ همان صفحه) و در بقیهٔ صفحات به «href» می‌رود.
  nav: [
    { id: "home", label: "صفحهٔ اصلی", anchor: "#top", href: "index.html" },
    { id: "news", label: "اخبار و رویدادها", anchor: "#news", href: "news.html" },
    { id: "media", label: "تولیدات", anchor: "#media", href: "media.html" },
    { id: "works", label: "تولیدات شاخص", anchor: "#works", href: "works.html" },
    { id: "about", label: "درباره ما", href: "about.html" },
    { id: "contact", label: "تماس با ما", anchor: "#contact", href: "contact.html" },
  ],

  // نسخهٔ انگلیسی: همان صفحه را در سایتِ انگلیسی باز می‌کند. TODO مالک: نشانیِ نهاییِ سایتِ انگلیسی (فعلاً پیش‌نمایشِ محلی)
  altLang: { label: "EN", lang: "en", title: "English version", base: "" },

  // خانوادهٔ دیبا (در فوتر). TODO مالک: نشانیِ نهاییِ سایتِ دیبانو (فعلاً پیش‌نمایشِ محلی)
  family: [{ name: "دیبانو", note: "استودیوی تصویر با هوش مصنوعی", href: "https://mohsen21571.github.io/dibano/" }],

  // دکمهٔ فراخوانِ هدر
  cta: { label: "ارسال طرح و همکاری", href: "contact.html#form" },

  // TODO مالک: نشانیِ صفحه‌ها. هر کدام خالی بماند، آیکنش نمایش داده نمی‌شود.
  social: [
    { name: "اینستاگرام", icon: "instagram", href: "https://instagram.com/Dibafilm.ir" },
    { name: "تلگرام", icon: "telegram", href: "https://t.me/DibaFilm_ir" },
    { name: "بله", icon: "bale", href: "https://ble.ir/dibafilm_ir" },
  ],

  // TODO مالک: اطلاعاتِ تماسِ واقعی
  contact: {
    address: "",
    phones: ["09057739556"],
    email: "",
    hours: "",
    mapLink: "", // لینکِ مسیریابی (نشان/بلد/گوگل‌مپ) — خالی = دکمه مخفی
    // نشانیِ سرویسِ دریافتِ فرم (اختیاری). خالی = فرم پیام را ارسال نمی‌کند و صادقانه می‌گوید.
    formEndpoint: "",
  },

  // اسلایدرِ تمام‌صفحهٔ بالای صفحهٔ اصلی
  hero: [
    { title: "زندگی زیبای اصغر", sub: "به کارگردانی علی فراهانی صدر", href: "work.html?id=zendegi-zibaye-asghar", image: "assets/img/works/zendegi-zibaye-asghar-wide.jpg" },
    { title: "قوی‌دل", sub: "برنده ۴ جایزه از جشنواره حقیقت", href: "work.html?id=ghavidel", image: "assets/img/works/ghavidel-wide.jpg" },
    { title: "ذهن بازمانده", sub: "به کارگردانی علی فراهانی صدر", href: "work.html?id=zehne-bazmandeh", image: "assets/img/works/zehne-bazmandeh-wide.jpg" },
  ],

  // صفحهٔ «درباره ما». TODO مالک: معرفیِ رسمیِ مجموعه. sample: true یادداشتِ «متن نمونه» را بالای صفحه نشان می‌دهد.
  // image: "assets/img/about.jpg" (اختیاری؛ خالی = تصویرِ موقتِ رنگی). icon یکی از: film tv camera smile music spark
  about: {
    sample: false,
    intro: [
      "این مجموعه در حوزه تولید مستند، برنامه‌های تلویزیونی و آثار ویژه پلتفرم‌های نمایش ویدئویی فعالیت داشته و در سال‌های اخیر، تولید آثار داستانی را نیز به حوزه فعالیت‌های خود افزوده است.",
      "دیبافیلم در طول سال‌های فعالیت خود، تجربه همکاری با شبکه‌های مختلف تلویزیونی و پلتفرم‌های نمایش ویدئویی را کسب کرده است. تنوع قالب‌های تولیدی، امکان تجربه در شیوه‌های مختلف روایت و داستان‌گویی را برای این مجموعه فراهم کرده است.",
      "نگاه دیبافیلم بر کشف سوژه‌های تازه، توسعه ایده‌های خلاقانه و خلق روایت‌هایی استوار است که بتوانند با مخاطب ارتباطی ماندگار برقرار کنند.",
    ],
    image: "assets/img/works/zendegi-zibaye-asghar-wide.jpg",
    areas: [
      { icon: "camera", title: "مستند" },
      { icon: "tv", title: "برنامه تلویزیونی" },
      { icon: "film", title: "آثار داستانی" },
    ],
    steps: [],
  },

  copyright: "تمامی حقوق مادی و معنوی این وب‌سایت متعلق به نما نگاره دیبا است.",
};
