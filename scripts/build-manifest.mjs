import { L, px, text, area, plain, color, image, url, collection, drop, choice, buyHint, statsFields, brandsFields, partnersFields, contactFields, reelsFields, offerFields, writeBundle } from "./kit.mjs";

const IMG = {
  hero: px(5445616, 1000),
  desk: px(7718794, 800),
  pencils: px(34511907, 600),
  marker: px(7695000, 600),
  fpen: px(204511, 700),
  marble: px(1509485, 600),
  sketch: px(196644, 700),
  colors: px(12585758, 600),
  rainbow: px(9282312, 600),
  shav: px(7054405, 600),
  nib: px(1090680, 600),
  planner: px(911059, 700),
  pink: px(6969315, 600),
  tape: px(13521059, 600),
  tapes: px(4729797, 600),
  flat2: px(5445610, 700),
  sticky: px(5554657, 600),
  spiral: px(27608025, 600),
  thumb: px(4729797, 200),
};

const PAPER = [["lined", "مسطّر"], ["dotted", "منقّط"], ["grid", "مربعات"], ["blank", "سادة"]];
const paperKind = (v) => drop("kind", "نوع الورق", PAPER, v);

const components = [
  {
    title: "واجهة الدفتر",
    icon: "sicon-image",
    name: "desk-hero",
    props: { "min-height": "640px" },
    fields: [
      text("kicker", "السطر العلوي", L("الدفتر الجديد", "The new notebook")),
      text("title", "العنوان", L("اكتب أفكارك", "Write your ideas")),
      text("title_accent", "الكلمة المسطّرة", L("على ورق يستحقها", "on paper that deserves them")),
      area("text", "النص", L("ورق ١٢٠ غرام لا يظهر الحبر من خلفه، يفتح مسطحاً، وغلاف تختار لونه واسمك عليه.", "120 gsm paper with no bleed-through, opens flat, and a cover in your colour with your name.")),
      image("image", "الصورة", "المقاس المقترح 900×900 بكسل (مربعة). تظهر كصورة بولارويد ملصقة.", IMG.hero),
      text("caption", "تعليق تحت الصورة", L("مكتبي هذا الصباح", "My desk this morning")),
      plain("price", "السعر (رقم)", "59"),
      text("button", "نص الزر", L("اطلب الدفتر", "Order the notebook")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "اسمك على الغلاف",
    icon: "sicon-format-fill",
    name: "cover-name",
    props: { "min-height": "540px" },
    fields: [
      text("kicker", "السطر العلوي", L("دفترك أنت", "Your own notebook")),
      text("title", "العنوان", L("اكتب اسمك واختر لون الغلاف", "Type your name and pick a cover")),
      area("text", "النص", L("نطبع الاسم بالحرارة على الغلاف بدون رسوم إضافية.", "We heat-print the name on the cover at no extra cost.")),
      text("sample", "اسم تجريبي", L("سارة", "Sara"), { max: 24 }),
      text("cover_line", "سطر صغير على الغلاف", L("دفتر · A5", "NOTEBOOK · A5"), { max: 24 }),
      collection("covers", "لون", [text("name", "الاسم", L("", ""), { max: 20 }), color("color", "لون الغلاف", "#22223b"), color("ink", "لون الكتابة", "#ffffff")], [
        { name: L("كحلي", "Navy"), color: "#22223b", ink: "#ffe066" }, { name: L("أحمر", "Red"), color: "#e63946", ink: "#ffffff" }, { name: L("أخضر", "Green"), color: "#2a7d5f", ink: "#ffffff" }, { name: L("وردي", "Pink"), color: "#f6c1cc", ink: "#22223b" }, { name: L("كريمي", "Cream"), color: "#efe3c8", ink: "#22223b" },
      ], 1, 8),
      plain("price", "السعر (رقم)", "59"),
      text("button", "نص الزر", L("اطلب بهذا الاسم", "Order with this name")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "أنواع الورق",
    icon: "sicon-list",
    name: "paper-types",
    props: { "min-height": "520px" },
    fields: [
      text("kicker", "السطر العلوي", L("الورق", "Paper")),
      text("title", "العنوان", L("أي ورق يناسبك؟", "Which paper suits you?")),
      area("text", "النص", L("", "")),
      collection("items", "ورق", [text("name", "الاسم", L("", ""), { max: 20 }), paperKind("lined"), text("use", "مناسب لـ", L("", ""), { max: 30 }), text("pages", "الصفحات", L("", ""), { max: 20 }), text("gsm", "السماكة", L("", ""), { max: 20 })], [
        { name: L("مسطّر", "Lined"), kind: choice("kind", "lined", "مسطّر"), use: L("المذاكرة والملاحظات", "Study and notes"), pages: L("١٦٠ صفحة", "160 pages"), gsm: L("١٠٠ غ", "100 gsm") },
        { name: L("منقّط", "Dotted"), kind: choice("kind", "dotted", "منقّط"), use: L("المخططات والجورنال", "Planners and journals"), pages: L("١٦٠ صفحة", "160 pages"), gsm: L("١٢٠ غ", "120 gsm") },
        { name: L("مربعات", "Grid"), kind: choice("kind", "grid", "مربعات"), use: L("الرياضيات والرسم", "Maths and drawing"), pages: L("١٢٠ صفحة", "120 pages"), gsm: L("١٠٠ غ", "100 gsm") },
        { name: L("سادة", "Blank"), kind: choice("kind", "blank", "سادة"), use: L("الرسم الحر", "Free sketching"), pages: L("٩٦ صفحة", "96 pages"), gsm: L("١٦٠ غ", "160 gsm") },
      ], 1, 6),
      text("button", "نص الزر", L("اختر هذا الورق", "Choose this paper")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "ألوان الحبر",
    icon: "sicon-format-fill",
    name: "ink-swatches",
    props: { "min-height": "500px" },
    fields: [
      text("kicker", "السطر العلوي", L("الأقلام", "Pens")),
      text("title", "العنوان", L("جرّب لون الحبر قبل أن تشتريه", "Try the ink before you buy")),
      area("text", "النص", L("اختر قلماً ويُرسم الخط بلونه أمامك.", "Pick a pen and watch it draw.")),
      collection("items", "قلم", [text("name", "الاسم", L("", ""), { max: 20 }), color("color", "اللون", "#22223b")], [
        { name: L("أسود", "Black"), color: "#22223b" }, { name: L("أزرق", "Blue"), color: "#2b6cb0" }, { name: L("أحمر", "Red"), color: "#e63946" }, { name: L("أخضر", "Green"), color: "#2a9d5c" }, { name: L("بنفسجي", "Violet"), color: "#7b4bc4" }, { name: L("برتقالي", "Orange"), color: "#f08a24" },
      ], 1, 12),
      plain("price", "سعر الطقم (رقم)", "45"),
      text("set_label", "وصف الطقم", L("طقم ٦ أقلام ٠٫٥ ملم", "Set of 6 pens, 0.5 mm")),
      text("button", "نص الزر", L("اطلب الطقم", "Order the set")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "قائمة المدرسة",
    icon: "sicon-list",
    name: "school-list",
    props: { "min-height": "560px" },
    fields: [
      text("kicker", "السطر العلوي", L("العودة للمدارس", "Back to school")),
      text("title", "العنوان", L("قائمة الصف جاهزة", "The class list, ready")),
      area("text", "النص", L("اختر الصف وأزل ما عندك، ونجهز الباقي في كيس واحد.", "Pick the grade, untick what you have, and we pack the rest in one bag.")),
      collection("grades", "صف", [text("name", "الاسم", L("", ""), { max: 20 })], [{ name: L("١ – ٣", "Grades 1–3") }, { name: L("٤ – ٦", "Grades 4–6") }, { name: L("متوسط وثانوي", "Middle and high") }], 1, 6),
      collection("items", "قطعة", [text("name", "القطعة", L("", ""), { max: 40 }), text("qty", "العدد", L("", ""), { max: 10 }), plain("price", "السعر", "0"), plain("grades", "أرقام الصفوف", "", "مثال: 1,2 . اتركه فارغاً لكل الصفوف.")], [
        { name: L("دفاتر مسطرة", "Lined notebooks"), qty: L("٦", "6"), price: "48", grades: "" },
        { name: L("أقلام رصاص", "Pencils"), qty: L("١٢", "12"), price: "18", grades: "1,2" },
        { name: L("ألوان خشبية", "Coloured pencils"), qty: L("٢٤", "24"), price: "35", grades: "1" },
        { name: L("دفتر مربعات", "Grid notebook"), qty: L("٢", "2"), price: "20", grades: "2,3" },
        { name: L("أقلام حبر", "Ink pens"), qty: L("٦", "6"), price: "30", grades: "2,3" },
        { name: L("مسطرة ومنقلة", "Ruler and protractor"), qty: L("١", "1"), price: "15", grades: "2,3" },
        { name: L("مقلمة", "Pencil case"), qty: L("١", "1"), price: "29", grades: "" },
      ], 1, 30),
      text("button", "نص الزر", L("أضف القائمة", "Add the list")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "ما في الصندوق",
    icon: "sicon-box",
    name: "kit-unbox",
    props: { "min-height": "520px" },
    fields: [
      text("kicker", "السطر العلوي", L("صندوق المكتب", "The desk box")),
      text("title", "العنوان", L("كل ما في الصندوق وكم توفّر", "What is in the box and what you save")),
      area("text", "النص", L("", "")),
      collection("items", "قطعة", [text("name", "القطعة", L("", ""), { max: 30 }), plain("price", "سعرها منفردة", "0")], [
        { name: L("دفتر A5", "A5 notebook"), price: "59" }, { name: L("طقم أقلام", "Pen set"), price: "45" }, { name: L("شريط واشي", "Washi tape"), price: "25" }, { name: L("أوراق لاصقة", "Sticky notes"), price: "18" }, { name: L("مخطط أسبوعي", "Weekly planner"), price: "39" }, { name: L("مقلمة", "Pencil case"), price: "29" },
      ], 1, 9),
      plain("price", "سعر الصندوق (رقم)", "169"),
      text("button", "نص الزر", L("اطلب الصندوق", "Order the box")),
      url("url", "رابط الزر", "", buyHint),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "أوراق الآراء اللاصقة",
    icon: "sicon-chat",
    name: "sticky-reviews",
    props: { "min-height": "460px" },
    fields: [
      text("kicker", "السطر العلوي", L("على الثلاجة", "On the fridge")),
      text("title", "العنوان", L("ملاحظات كتبها عملاؤنا", "Notes our customers left")),
      area("text", "النص", L("", "")),
      collection("items", "ملاحظة", [area("text", "الرأي", L("", "")), text("name", "الاسم", L("", ""), { max: 30 }), text("note", "سطر صغير", L("", ""), { max: 30 })], [
        { text: L("الحبر ما يطلع من الخلف أبداً!", "The ink never bleeds through!"), name: L("ريم", "Reem"), note: L("طالبة", "student") },
        { text: L("اسمي على الغلاف طلع أجمل من الصورة.", "My name on the cover looks better than the photo."), name: L("ليان", "Layan"), note: L("جدة", "Jeddah") },
        { text: L("قائمة المدرسة وفرت علي ساعتين في المكتبة.", "The school list saved me two hours at the shop."), name: L("أم خالد", "Umm Khalid"), note: L("الرياض", "Riyadh") },
        { text: L("صندوق المكتب هدية مثالية للتخرج.", "The desk box is a perfect graduation gift."), name: L("نواف", "Nawaf"), note: L("الدمام", "Dammam") },
      ], 1, 12),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "لوحة الفيديو (ريلز)",
    icon: "sicon-image",
    name: "desk-reels",
    props: { "min-height": "560px" },
    fields: reelsFields({ kicker: ["على اللوحة", "Pinned up"], title: ["مقاطع من مكاتب عملائنا", "Clips from our customers' desks"], text: ["", ""],
      items: [
        ["https://videos.pexels.com/video-files/5191394/5191394-sd_506_960_25fps.mp4", "https://images.pexels.com/photos/5445616/pexels-photo-5445616.jpeg?auto=compress&cs=tinysrgb&w=1000", ["أول صفحة", "The first page"], ["دفتر مسطّر", "Lined notebook"], ["اختر الورق", "Pick the paper"], "#paper"],
        ["https://videos.pexels.com/video-files/6143546/6143546-sd_506_960_25fps.mp4", "https://images.pexels.com/videos/6143546/pexels-photo-6143546.jpeg?auto=compress&cs=tinysrgb&w=600", ["تجربة القلم", "Testing the pen"], ["حبر ٠٫٥ ملم", "0.5 mm ink"], ["الأقلام", "Pens"], "#ink"],
        ["https://videos.pexels.com/video-files/6186809/6186809-sd_506_960_30fps.mp4", "https://images.pexels.com/videos/6186809/pexels-photo-6186809.jpeg?auto=compress&cs=tinysrgb&w=600", ["مخطط الأسبوع", "The weekly plan"], ["ورق منقّط", "Dotted paper"], ["", ""], ""],
        ["https://videos.pexels.com/video-files/6929080/6929080-sd_360_640_30fps.mp4", "https://images.pexels.com/photos/27608025/pexels-photo-27608025.jpeg?auto=compress&cs=tinysrgb&w=600", ["ملاحظات المذاكرة", "Study notes"], ["قائمة المدرسة", "School list"], ["القائمة", "The list"], "#school"],
      ] }),
  },
  {
    title: "أسئلة الدفتر",
    icon: "sicon-help",
    name: "desk-faq",
    props: { "min-height": "420px" },
    fields: [
      text("kicker", "السطر العلوي", L("أسئلة", "Questions")),
      text("title", "العنوان", L("أسئلة على الهامش", "Questions in the margin")),
      area("text", "النص", L("", "")),
      collection("items", "سؤال", [text("q", "السؤال", L("", ""), { max: 160 }), area("a", "الجواب", L("", ""))], [
        { q: L("كم يأخذ طباعة الاسم؟", "How long does name printing take?"), a: L("يوم عمل واحد قبل الشحن.", "One working day before shipping.") },
        { q: L("هل الأقلام قابلة لإعادة التعبئة؟", "Are the pens refillable?"), a: L("نعم، وتتوفر عبوات الحبر في المتجر.", "Yes, and refills are in the store.") },
        { q: L("هل تبيعون بالجملة للمدارس؟", "Do you sell in bulk to schools?"), a: L("نعم، راسلنا بالكميات ونرسل عرض سعر.", "Yes, message us the quantities for a quote.") },
      ], 1, 12),
      color("bg_color", "لون الخلفية"),
    ],
  },
  {
    title: "أرقام الدفتر (إحصائيات)",
    icon: "sicon-chart",
    name: "desk-stats",
    props: { "min-height": "280px" },
    fields: statsFields({
      kicker: ["بالأرقام", "In numbers"], title: ["صفحات كُتبت بأدواتنا", "Pages written with our tools"],
      items: [[["٥٢٠٠٠", "52,000"], ["دفتر عليه اسم صاحبه", "notebooks with a name"]], [["١٢٠", "120"], ["غرام سماكة الورق", "gsm paper"]], [["٣٤٠", "340"], ["مدرسة طلبت القائمة", "schools ordered lists"]], [["٤٫٩", "4.9"], ["تقييم العملاء", "customer rating"]]],
    }),
  },
  {
    title: "بطاقات الأقسام (ماركات)",
    icon: "sicon-award",
    name: "paper-mills",
    props: { "min-height": "320px" },
    fields: brandsFields({
      kicker: ["الأقسام", "Departments"], title: ["كل ما على المكتب", "All on the desk"],
      items: [
        [["الدفاتر", "Notebooks"], ["A4 و A5", "A4 and A5"], IMG.spiral],
        [["الأقلام", "Pens"], ["حبر وجل", "Ink and gel"], IMG.nib],
        [["الألوان", "Colours"], ["خشبية ومائية", "Wood and water"], IMG.rainbow],
        [["المخططات", "Planners"], ["أسبوعية وشهرية", "Weekly and monthly"], IMG.planner],
        [["الواشي والملصقات", "Washi and stickers"], ["للتزيين", "To decorate"], IMG.tapes],
        [["الملاحظات اللاصقة", "Sticky notes"], ["ألوان فاتحة", "Pastel colours"], IMG.sticky],
      ],
    }),
  },
  {
    title: "توقيعات الشركاء (شركاء النجاح)",
    icon: "sicon-users",
    name: "desk-partners",
    props: { "min-height": "300px" },
    fields: partnersFields({
      kicker: ["شركاء النجاح", "Our partners"], title: ["وقّعوا معنا", "They signed with us"],
      text: ["مدارس ومكتبات ومطابع نعمل معها كل موسم دراسي.", "Schools, bookshops and printers we work with every school year."],
      items: [[["مدارس الرواد", "Rowad schools"], ["القوائم", "School lists"]], [["مكتبة الحي", "The local bookshop"], ["البيع", "Retail"]], [["مطبعة الأوراق", "Paper press"], ["الطباعة", "Printing"]], [["التوصيل السريع", "Express courier"], ["الشحن", "Delivery"]]],
    }),
  },
  {
    title: "دفتر الملاحظات (تواصل سريع)",
    icon: "sicon-phone",
    name: "desk-help",
    props: { "min-height": "320px" },
    fields: contactFields({
      kicker: ["تواصل سريع", "Quick contact"], title: ["اترك لنا ملاحظة", "Leave us a note"],
      text: ["أرسل قائمة المدرسة أو فكرة الغلاف ونجهزها لك.", "Send the school list or a cover idea and we prepare it."],
      phoneText: ["اتصل بنا", "Call us"], waText: ["أرسل القائمة", "Send the list"],
      waMessage: ["مرحباً، عندي قائمة مدرسية", "Hello, I have a school list"],
      hours: ["نرد يومياً من ٩ صباحاً حتى ١١ مساءً", "Daily 9 am to 11 pm"],
    }),
  },
  {
    title: "الورقة اللاصقة للخصم (نافذة الخصم)",
    icon: "sicon-star",
    name: "desk-offer",
    props: { "min-height": "320px" },
    fields: offerFields({ kicker: ["لا تنسَ!", "Don't forget!"], title: ["خصم العودة للمدارس", "Back-to-school discount"], text: ["الصق الكود عند الدفع على أي قائمة مدرسية أو صندوق.", "Paste the code at checkout on any school list or box."], percent: ["٢٥٪", "25%"], code: "SCHOOL25", note: ["حتى نهاية الأسبوع الأول من الدراسة.", "Until the end of the first school week."], button: ["جهّز القائمة", "Build the list"], image: IMG.flat2 }),
  },
];

const tail = ["desk-stats", "paper-mills", "desk-partners", "desk-help", "desk-offer"];
const templates = [
  { name: "daftar", is_default: true, primary_color: "#e63946", order: ["desk-hero", "cover-name", "paper-types", "ink-swatches", "school-list", "kit-unbox", "sticky-reviews", "desk-reels", "desk-faq", ...tail] },
  { name: "qalam", is_default: false, primary_color: "#2b6cb0", order: ["desk-hero", "school-list", "kit-unbox", "sticky-reviews", "desk-reels", "desk-faq", ...tail] },
];

writeBundle({
  slug: "tw-stationery-landing",
  name: { ar: "مجموعة القرطاسية", en: "Saji Stationery" },
  description: {
    ar: "صفحتا هبوط لمتاجر القرطاسية. دفتر تعرض الدفتر واسمك على الغلاف وأنواع الورق وألوان الحبر وقائمة المدرسة والصندوق، وقلم تختصر الطريق إلى القائمة المدرسية والصندوق والآراء.",
    en: "Two landing pages for stationery stores. Daftar shows the notebook, a named cover, paper types, ink colours, a school list and the box. Qalam goes straight to the school list, the box and reviews.",
  },
}, components, templates);
