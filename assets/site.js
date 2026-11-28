/* =====================================================================
   ⚙️  بيانات الشركة — عدّل هنا فقط
   كل القيم الفارغة "" تظهر في الموقع كنص بديل حتى تُستبدل بالبيانات الحقيقية.
   ===================================================================== */
const SITE = {
  phone: "",            // مثال: "+20 10 0000 0000"
  whatsapp: "",         // أرقام فقط مع كود الدولة، مثال: "201000000000"
  email: "",            // مثال: "info@emaar-eg.com"
  address: { ar: "القاهرة – جمهورية مصر العربية", en: "Cairo, Egypt" },  // أضف العنوان التفصيلي
  hours:   { ar: "", en: "" },   // مثال: { ar:"السبت – الخميس: 9 ص – 6 م", en:"Sat – Thu: 9am – 6pm" }
  mapQuery: "Cairo, Egypt",      // اسم/عنوان المقر كما يظهر في خرائط Google
  root: "/-/",                   // مسار الموقع: "/-/" على GitHub Pages — غيّره إلى "/" عند ربط دومين خاص (وأعد البناء)
  domain: "https://ahmedaliiibrahim-hub.github.io",  // الدومين بدون "/" في الآخر
  social: { facebook: "", instagram: "", linkedin: "", tiktok: "", youtube: "" },
  formEndpoint: "",     // اختياري: رابط Formspree أو API لاستقبال الطلبات مباشرة (POST JSON)
  // صور حقيقية (روابط أو مسارات مثل "images/hero.jpg"). الفارغ يُعرض بخلفية رخام مولّدة.
  images: { hero: "", intro: "", about: "" },
  // أرقام/حقائق عن الشركة — تُعرض فقط إذا أُضيفت. مثال:
  // { value:"15+", ar:"سنة خبرة", en:"Years of experience" }
  facts: []
};

/* المشروعات — البيانات الحالية نماذج توضيحية (sample:true) تُستبدل بالمشروعات الفعلية.
   images: مصفوفة روابط صور. cat: residential | commercial | administrative | hospitality */
const PROJECTS = [
  { id:"p1", sample:true, cat:"residential", mb:"calacatta",
    title:{ar:"نموذج مشروع ١ — شقة سكنية", en:"Sample Project 1 — Residential Apartment"},
    location:{ar:"", en:""}, area:"", year:"",
    scope:["marble","floors","paint","ceilings"],
    desc:{ar:"هذا وصف نموذجي يُستبدل بوصف المشروع الفعلي: نطاق الأعمال، الخامات المستخدمة، التحديات وطريقة التنفيذ، والنتيجة النهائية.", en:"This is placeholder text to be replaced with the real project description: scope of work, materials used, challenges, execution approach and final result."},
    images:[] },
  { id:"p2", sample:true, cat:"residential", mb:"nero",
    title:{ar:"نموذج مشروع ٢ — فيلا", en:"Sample Project 2 — Villa"},
    location:{ar:"", en:""}, area:"", year:"",
    scope:["marble","walls","turnkey"],
    desc:{ar:"وصف نموذجي يُستبدل بالبيانات الفعلية للمشروع.", en:"Placeholder description to be replaced with real project data."},
    images:[] },
  { id:"p3", sample:true, cat:"administrative", mb:"carrara",
    title:{ar:"نموذج مشروع ٣ — مقر إداري", en:"Sample Project 3 — Office Headquarters"},
    location:{ar:"", en:""}, area:"", year:"",
    scope:["floors","ceilings","paint"],
    desc:{ar:"وصف نموذجي يُستبدل بالبيانات الفعلية للمشروع.", en:"Placeholder description to be replaced with real project data."},
    images:[] },
  { id:"p4", sample:true, cat:"commercial", mb:"emperador",
    title:{ar:"نموذج مشروع ٤ — معرض تجاري", en:"Sample Project 4 — Retail Showroom"},
    location:{ar:"", en:""}, area:"", year:"",
    scope:["marble","walls"],
    desc:{ar:"وصف نموذجي يُستبدل بالبيانات الفعلية للمشروع.", en:"Placeholder description to be replaced with real project data."},
    images:[] },
  { id:"p5", sample:true, cat:"hospitality", mb:"crema",
    title:{ar:"نموذج مشروع ٥ — مطعم / كافيه", en:"Sample Project 5 — Restaurant / Café"},
    location:{ar:"", en:""}, area:"", year:"",
    scope:["marble","floors","ceilings"],
    desc:{ar:"وصف نموذجي يُستبدل بالبيانات الفعلية للمشروع.", en:"Placeholder description to be replaced with real project data."},
    images:[] },
  { id:"p6", sample:true, cat:"residential", mb:"galala",
    title:{ar:"نموذج مشروع ٦ — دوبلكس", en:"Sample Project 6 — Duplex"},
    location:{ar:"", en:""}, area:"", year:"",
    scope:["marble","floors","paint","turnkey"],
    desc:{ar:"وصف نموذجي يُستبدل بالبيانات الفعلية للمشروع.", en:"Placeholder description to be replaced with real project data."},
    images:[] }
];

/* ===================== Content (bilingual) ===================== */
const SERVICES = [
  { id:"marble", ic:"marble", ar:{t:"أعمال الرخام والجرانيت", d:"تخصصنا الأساسي: توريد وتركيب الرخام والجرانيت بأعلى درجات الدقة في التوزيع والتركيب والتشطيب.", l:["الأرضيات والسلالم","تكسيات الحوائط","أسطح المطابخ والحمامات","الأعتاب والمداخل"]},
    en:{t:"Marble & Granite Works", d:"Our core specialty: supplying and installing marble and granite with precise layout, installation and finishing.", l:["Floors & staircases","Wall cladding","Kitchen & bathroom countertops","Sills, thresholds & entrances"]}},
  { id:"floors", ic:"floor", ar:{t:"الأرضيات", d:"تنفيذ الأرضيات بمختلف خاماتها مع ضبط المناسيب والتسوية والفواصل.", l:["بورسلين وسيراميك","باركيه وأرضيات خشبية","تجهيز الطبقات والتسوية"]},
    en:{t:"Flooring", d:"Floors in a range of materials with careful levelling, alignment and joints.", l:["Porcelain & ceramic","Parquet & wood flooring","Screeding & levelling"]}},
  { id:"paint", ic:"paint", ar:{t:"الدهانات والديكورات", d:"دهانات حديثة وتشطيبات ديكورية تعكس طابع المكان وتُبرز تفاصيله.", l:["دهانات داخلية حديثة","ورق حائط","تشطيبات ديكورية خاصة"]},
    en:{t:"Painting & Décor", d:"Modern paints and decorative finishes that express the character of each space.", l:["Modern interior paints","Wallpaper","Special decorative finishes"]}},
  { id:"ceilings", ic:"ceiling", ar:{t:"الأسقف والجبس بورد", d:"أسقف معلقة وتصميمات جبسية مع تجهيزات الإضاءة المخفية.", l:["أسقف جبس بورد","كرانيش وتفاصيل جبسية","تجهيز الإضاءة المخفية"]},
    en:{t:"Ceilings & Gypsum Board", d:"Suspended ceilings and gypsum designs with concealed lighting provisions.", l:["Gypsum board ceilings","Cornices & gypsum details","Concealed lighting provisions"]}},
  { id:"walls", ic:"wall", ar:{t:"تكسيات الحوائط", d:"تكسيات حوائط فاخرة تمنح الفراغات عمقاً وطابعاً معمارياً مميزاً.", l:["تكسيات رخام","بانوهات ديكورية","تكسيات خشبية وبدائلها"]},
    en:{t:"Wall Cladding", d:"Refined wall cladding that gives spaces depth and architectural character.", l:["Marble cladding","Decorative panels","Wood cladding & alternatives"]}},
  { id:"supply", ic:"supply", ar:{t:"التوريدات", d:"توريد خامات التشطيب والرخام وفق المواصفات المعتمدة للمشروع.", l:["خامات الرخام والجرانيت","خامات التشطيبات الداخلية","الالتزام بالمواصفات المعتمدة"]},
    en:{t:"Supplies", d:"Supply of finishing materials and marble according to approved project specifications.", l:["Marble & granite","Interior finishing materials","Compliance with approved specs"]}},
  { id:"turnkey", ic:"key", ar:{t:"التشطيب المتكامل", d:"إدارة وتنفيذ أعمال التشطيب الداخلي من البداية حتى التسليم.", l:["تنسيق جميع البنود","متابعة الجدول الزمني","التسليم النهائي"]},
    en:{t:"Complete Fit-Out", d:"Managing and delivering interior finishing works from start to handover.", l:["Coordinating all trades","Schedule follow-up","Final handover"]}}
];

const CATS = { residential:{ar:"سكني",en:"Residential"}, commercial:{ar:"تجاري",en:"Commercial"}, administrative:{ar:"إداري",en:"Administrative"}, hospitality:{ar:"مطاعم وضيافة",en:"Hospitality"} };

const STEPS = [
  {ar:{t:"التواصل والاستشارة",d:"نتعرف على احتياجاتك وطبيعة المشروع."}, en:{t:"Consultation",d:"We understand your needs and the nature of the project."}},
  {ar:{t:"المعاينة والقياس",d:"معاينة الموقع وتحديد الكميات والمقاسات."}, en:{t:"Site Survey",d:"Visiting the site and taking measurements and quantities."}},
  {ar:{t:"عرض السعر",d:"عرض مفصل وواضح لكل بند من بنود الأعمال."}, en:{t:"Quotation",d:"A clear, itemised quotation for every work item."}},
  {ar:{t:"التنفيذ والمتابعة",d:"تنفيذ الأعمال وفق الخامات والجدول المعتمد."}, en:{t:"Execution",d:"Delivering the works with approved materials and schedule."}},
  {ar:{t:"التسليم",d:"مراجعة نهائية دقيقة وتسليم المشروع."}, en:{t:"Handover",d:"A thorough final review and project handover."}}
];

const WHY = [
  {ic:"marble", ar:{t:"تخصص حقيقي في الرخام",d:"الرخام ليس بنداً جانبياً لدينا، بل هو محور تخصصنا واهتمامنا."}, en:{t:"True Marble Specialty",d:"Marble isn't a side item for us — it's the core of our expertise and focus."}},
  {ic:"detail", ar:{t:"الاهتمام بالتفاصيل",d:"من توزيع العروق ومطابقة الألوان إلى الفواصل والزوايا والتلميع."}, en:{t:"Attention to Detail",d:"From vein layout and colour matching to joints, corners and polishing."}},
  {ic:"doc", ar:{t:"وضوح في التسعير",d:"عرض سعر مفصل لكل بند، دون غموض أو بنود مخفية."}, en:{t:"Transparent Pricing",d:"An itemised quotation with no ambiguity or hidden items."}},
  {ic:"clock", ar:{t:"الالتزام بالمواعيد",d:"نعمل وفق جدول زمني متفق عليه ونتابع التقدم باستمرار."}, en:{t:"Commitment to Schedule",d:"We work to an agreed timeline and track progress continuously."}},
  {ic:"key", ar:{t:"خدمة متكاملة",d:"تشطيب وتوريد تحت مظلة واحدة لتسهيل إدارة مشروعك."}, en:{t:"Integrated Service",d:"Finishing and supplies under one roof to simplify your project."}},
  {ic:"chat", ar:{t:"تواصل مستمر",d:"قناة تواصل مباشرة معك طوال مراحل التنفيذ."}, en:{t:"Ongoing Communication",d:"A direct line of communication with you throughout the works."}}
];

const VM = [
  {ar:{t:"رؤيتنا",d:"أن تكون إعمار اسماً موثوقاً في التشطيبات الداخلية وأعمال الرخام، يرتبط بالجودة والفخامة."}, en:{t:"Our Vision",d:"For Emaar to be a trusted name in interior finishing and marble works, associated with quality and refinement."}},
  {ar:{t:"رسالتنا",d:"تقديم تشطيبات داخلية متقنة تجمع بين جمال الخامة ودقة التنفيذ، مع تجربة واضحة ومريحة للعميل."}, en:{t:"Our Mission",d:"Delivering meticulous interior finishes that combine beautiful materials with precise execution, and a clear, comfortable client experience."}},
  {ar:{t:"قيمنا",d:"الإتقان، الشفافية، الالتزام، واحترام تفاصيل كل مشروع مهما كان حجمه."}, en:{t:"Our Values",d:"Craftsmanship, transparency, commitment, and respect for the details of every project, whatever its size."}}
];

const MATS = [
  {mb:"carrara",  ar:{t:"كرارا", s:"رخام أبيض بعروق رمادية"}, en:{t:"Carrara", s:"White marble, grey veining"}},
  {mb:"calacatta",ar:{t:"كالاكاتا", s:"أبيض بعروق ذهبية بارزة"}, en:{t:"Calacatta", s:"White with bold gold veins"}},
  {mb:"crema",    ar:{t:"كريما مارفيل", s:"بيج دافئ هادئ"}, en:{t:"Crema Marfil", s:"Warm, calm beige"}},
  {mb:"nero",     ar:{t:"نيرو ماركينا", s:"أسود بعروق بيضاء"}, en:{t:"Nero Marquina", s:"Black with white veins"}},
  {mb:"emperador",ar:{t:"إمبرادور", s:"بني بعروق فاتحة"}, en:{t:"Emperador", s:"Brown with light veins"}},
  {mb:"galala",   ar:{t:"جلالة", s:"رخام مصري بيج"}, en:{t:"Galala", s:"Egyptian beige marble"}},
  {mb:"granite",  ar:{t:"جرانيت", s:"صلابة عالية للأسطح"}, en:{t:"Granite", s:"High durability surfaces"}}
];

const APPS = [
  {mb:"carrara", s:2, ar:{t:"الأرضيات",d:"مساحات متصلة بتوزيع متناسق للعروق"}, en:{t:"Floors",d:"Seamless areas with balanced vein layout"}},
  {mb:"crema", s:4, ar:{t:"السلالم",d:"درجات وقوائم ونهايات بتفاصيل دقيقة"}, en:{t:"Staircases",d:"Treads, risers and edges with fine detail"}},
  {mb:"calacatta", s:6, ar:{t:"تكسيات الحوائط",d:"حوائط مميزة ومطابقة الألواح"}, en:{t:"Wall Cladding",d:"Feature walls and book-matched slabs"}},
  {mb:"nero", s:8, ar:{t:"أسطح المطابخ",d:"أسطح عملية بمظهر فاخر"}, en:{t:"Kitchen Countertops",d:"Practical surfaces with a luxurious look"}},
  {mb:"galala", s:10, ar:{t:"الحمامات",d:"وحدات أحواض وتكسيات وأرضيات"}, en:{t:"Bathrooms",d:"Vanities, cladding and floors"}},
  {mb:"emperador", s:12, ar:{t:"المداخل والأعتاب",d:"لمسات تحدد طابع المكان من أول نظرة"}, en:{t:"Entrances & Sills",d:"Touches that define a space at first glance"}}
];

const FINS = [
  {mb:"carrara", ar:{t:"لامع (Polished)",d:"سطح عاكس يُبرز عمق الألوان والعروق."}, en:{t:"Polished",d:"A reflective surface that brings out colour depth and veining."}},
  {mb:"crema", ar:{t:"مطفي (Honed)",d:"ملمس ناعم غير لامع بطابع هادئ ومعاصر."}, en:{t:"Honed",d:"A smooth matte feel with a calm, contemporary character."}},
  {mb:"emperador", ar:{t:"مصنفر / جلدي (Leathered)",d:"ملمس طبيعي بارز يمنح السطح دفئاً."}, en:{t:"Leathered / Brushed",d:"A natural textured feel that adds warmth."}},
  {mb:"granite", ar:{t:"مُعالج (Flamed)",d:"ملمس خشن مقاوم للانزلاق، مناسب للجرانيت."}, en:{t:"Flamed",d:"A rough, slip-resistant texture, suited to granite."}}
];

const MSTEPS = [
  {ar:{t:"اختيار الخامة",d:"اعتماد نوع الرخام ومطابقة الألوان."}, en:{t:"Material Selection",d:"Approving the marble type and matching tones."}},
  {ar:{t:"القياس والتوزيع",d:"خطة توزيع الألواح واتجاه العروق."}, en:{t:"Measuring & Layout",d:"Planning slab layout and vein direction."}},
  {ar:{t:"التجهيز",d:"تجهيز القطع حسب المقاسات المعتمدة."}, en:{t:"Preparation",d:"Preparing pieces to approved dimensions."}},
  {ar:{t:"التركيب",d:"تركيب دقيق مع ضبط المناسيب والفواصل."}, en:{t:"Installation",d:"Precise fixing with accurate levels and joints."}},
  {ar:{t:"الجلي والحماية",d:"الجلي والتلميع والمعالجة النهائية."}, en:{t:"Polishing & Sealing",d:"Grinding, polishing and final protection."}}
];

const FAQ = [
  {ar:{q:"كيف أطلب عرض سعر؟",a:"من صفحة «اطلب عرض سعر» أو مباشرة عبر واتساب، مع ذكر نوع المشروع والمساحة التقريبية والأعمال المطلوبة."}, en:{q:"How do I request a quotation?",a:"Use the “Request a Quote” page or message us on WhatsApp with the project type, approximate area and required works."}},
  {ar:{q:"ما المعلومات التي تساعد على دقة عرض السعر؟",a:"المساحة التقريبية، حالة الوحدة، الأعمال المطلوبة، الخامات المفضلة، وأي صور أو مخططات متاحة."}, en:{q:"What information helps make the quote accurate?",a:"Approximate area, unit condition, required works, preferred materials, and any available photos or drawings."}},
  {ar:{q:"هل يمكن اختيار خامة الرخام قبل التنفيذ؟",a:"نعم، يتم الاتفاق على الخامة واعتمادها مع العميل قبل بدء الأعمال."}, en:{q:"Can I choose the marble before work begins?",a:"Yes — the material is agreed and approved with the client before works start."}},
  {ar:{q:"ما المناطق التي تعملون بها؟",a:"مقر الشركة في القاهرة. تواصل معنا لمعرفة إمكانية تنفيذ مشروعك في منطقتك."}, en:{q:"Which areas do you work in?",a:"We are based in Cairo. Contact us to check whether we can take on your project in your area."}}
];

const PTYPES = { ar:["شقة سكنية","فيلا / دوبلكس","مكتب / مقر إداري","محل / معرض تجاري","مطعم / كافيه / فندق","أخرى"], en:["Apartment","Villa / Duplex","Office / HQ","Shop / Showroom","Restaurant / Café / Hotel","Other"] };
const PSTATE = { ar:["على الطوب","نصف تشطيب","تجديد / إعادة تشطيب","غير محدد"], en:["Core & shell","Semi-finished","Renovation","Not sure"] };
const PTIME  = { ar:["فوراً","خلال شهر","خلال ١–٣ أشهر","لاحقاً / للاستعلام فقط"], en:["Immediately","Within a month","Within 1–3 months","Later / enquiry only"] };

const T = {
ar:{
  skip:"انتقل إلى المحتوى", brand:"إعمار", brandFull:"إعمار للمقاولات العامة والتوريدات", langSwitch:"English",
  nav_home:"الرئيسية", nav_about:"من نحن", nav_services:"خدماتنا", nav_marble:"أعمال الرخام", nav_projects:"معرض المشروعات", nav_why:"لماذا إعمار؟", nav_quote:"اطلب عرض سعر", nav_contact:"تواصل معنا",
  ctaQuote:"اطلب عرض سعر", ctaWorks:"شاهد أعمالنا", ctaMarble:"استكشف أعمال الرخام", chatWa:"تحدث معنا عبر واتساب",
  heroEyebrow:"فخامة الرخام • دقة التنفيذ", heroTitle:"تشطيبات داخلية<br>وأعمال <em>رخام</em> في القاهرة",
  heroLead:"إعمار للمقاولات العامة والتوريدات — شريكك في التشطيبات الداخلية بمختلف أنواعها، مع تخصص مميز في أعمال الرخام. من القاهرة.",
  badgeT:"تخصص في الرخام", badgeS:"من اختيار الخامة حتى التلميع النهائي",
  aboutK:"عن إعمار", introT:"تشطيبات تليق بالمكان، ورخام يُعبّر عنه",
  introP1:"إعمار للمقاولات العامة والتوريدات شركة مصرية مقرها القاهرة، تعمل في مجال التشطيبات الداخلية بمختلف أنواعها، وتتميز بتخصصها في أعمال الرخام.",
  introP2:"نؤمن أن جودة التشطيب تظهر في التفاصيل: في توزيع العروق، ودقة الفواصل، ونظافة الزوايا، وجودة التلميع النهائي.",
  ticks:["تشطيبات داخلية متكاملة","تخصص مميز في الرخام والجرانيت","توريد خامات التشطيب"],
  moreAbout:"تعرّف علينا أكثر",
  servicesK:"خدماتنا", servicesT:"حلول تشطيب متكاملة", servicesS:"نقدم مجموعة من خدمات التشطيب الداخلي، يتصدرها تخصصنا في أعمال الرخام والجرانيت.",
  more:"التفاصيل", allServices:"كل الخدمات",
  marbleK:"تخصصنا", marbleFeatT:"الرخام… حيث تصنع التفاصيل الفرق", marbleFeatP:"كل لوح رخام فريد بعروقه وألوانه، ونتعامل معه بعناية من مرحلة الاختيار حتى التلميع النهائي.",
  marbleTicks:["مطابقة الألوان وتوزيع العروق","دقة القياس والتركيب","جلي وتلميع وحماية نهائية"],
  swNote:"الصور المعروضة خلفيات توضيحية للخامات وتُستبدل بصور حقيقية. نوع الخامة يُحدد حسب كل مشروع.",
  projectsK:"أعمالنا", projectsT:"مختارات من المشروعات", allProjects:"كل المشروعات", viewProject:"عرض المشروع", sample:"نموذج",
  processK:"طريقة العمل", processT:"من الفكرة إلى التسليم",
  whyK:"لماذا إعمار؟", whyT:"ما الذي يميز تجربتك معنا",
  aboutHeroP:"شركة مصرية للمقاولات العامة والتوريدات، متخصصة في التشطيبات الداخلية وأعمال الرخام.",
  aboutT:"إعمار للمقاولات العامة والتوريدات",
  aboutP1:"إعمار للمقاولات العامة والتوريدات شركة مقرها القاهرة – جمهورية مصر العربية، تعمل في مجال التشطيبات الداخلية بمختلف أنواعها، مع تخصص مميز في أعمال الرخام.",
  aboutP2:"نرى أن التشطيب الجيد يبدأ من فهم المكان واحتياجات صاحبه، ثم اختيار الخامة المناسبة، وصولاً إلى تنفيذ دقيق يحترم التفاصيل.",
  aboutP3:"نسعى لأن تكون كل تجربة مع إعمار واضحة ومريحة: عرض سعر مفصل، تواصل مستمر، والتزام بما يتم الاتفاق عليه.",
  vmK:"رؤيتنا ورسالتنا", vmT:"ما نؤمن به",
  marbleHeroP:"تخصصنا المميز: أعمال الرخام والجرانيت للأرضيات والسلالم والحوائط والأسطح.",
  appsK:"التطبيقات", appsT:"أين نستخدم الرخام؟", appsS:"تطبيقات متعددة للرخام والجرانيت داخل المساحات السكنية والتجارية والإدارية.",
  matK:"الخامات", matT:"نماذج من خامات الرخام والجرانيت", matS:"أمثلة لأنواع شائعة من الرخام والجرانيت؛ يتم الاتفاق على الخامة واعتمادها حسب طبيعة كل مشروع.",
  finK:"التشطيب السطحي", finT:"أنواع تشطيب سطح الرخام",
  mStepsK:"مراحل التنفيذ", mStepsT:"رحلة الرخام في مشروعك",
  projectsHeroP:"معرض لأعمال إعمار في التشطيبات الداخلية والرخام.", filterAll:"الكل",
  pd_cat:"التصنيف", pd_loc:"الموقع", pd_area:"المساحة", pd_year:"السنة", pd_scope:"نطاق الأعمال", pd_about:"عن المشروع", pd_gallery:"معرض الصور", pd_prev:"المشروع السابق", pd_next:"المشروع التالي", pd_similar:"هل لديك مشروع مشابه؟", pd_similarP:"أرسل لنا تفاصيل مشروعك وسنتواصل معك لتجهيز عرض السعر.", m2:"م²", tbd:"يُضاف لاحقاً", notFound:"المشروع غير موجود",
  whyHeroP:"أسباب تجعل إعمار اختياراً مناسباً لمشروع التشطيب القادم.",
  faqK:"أسئلة شائعة", faqT:"إجابات سريعة", faqS:"لم تجد إجابتك؟ تواصل معنا مباشرة وسنسعد بالرد على استفسارك.",
  quoteHeroP:"شاركنا تفاصيل مشروعك، وسنتواصل معك لتجهيز عرض سعر مناسب.",
  f_name:"الاسم", f_phone:"رقم الهاتف / واتساب", f_email:"البريد الإلكتروني", f_loc:"موقع المشروع (المدينة / المنطقة)", f_type:"نوع المشروع", f_state:"حالة الوحدة", f_area:"المساحة التقريبية (م²)", f_time:"موعد البدء المتوقع", f_services:"الأعمال المطلوبة", f_details:"تفاصيل إضافية", f_message:"رسالتك", choose:"اختر…",
  e_name:"من فضلك اكتب الاسم", e_phone:"من فضلك اكتب رقم هاتف صحيح", e_email:"البريد الإلكتروني غير صحيح", e_select:"من فضلك اختر نوع المشروع", e_services:"اختر بنداً واحداً على الأقل", e_msg:"من فضلك اكتب رسالتك",
  sendWa:"إرسال عبر واتساب", sendMail:"إرسال عبر البريد", sending:"جارٍ الإرسال…",
  formHint:"بالضغط على الإرسال سيتم فتح واتساب برسالة جاهزة تحتوي على بيانات طلبك.",
  okT:"تم تجهيز طلبك", okT2:"شكراً لتواصلك", okP:"سيتم التواصل معك في أقرب وقت لمتابعة طلبك.", okNew:"طلب جديد", okNew2:"رسالة جديدة",
  qAsideT:"كيف نُجهّز عرض السعر؟", qAsideP:"كلما كانت التفاصيل أوضح، كان عرض السعر أدق.",
  qSteps:["نراجع بيانات طلبك","نتواصل معك لاستكمال التفاصيل","نحدد موعد المعاينة إذا لزم الأمر","نرسل لك عرض سعر مفصل"],
  contactHeroP:"يسعدنا تواصلك للاستفسار أو لمناقشة مشروعك.",
  c_phone:"الهاتف", c_wa:"واتساب", c_email:"البريد الإلكتروني", c_addr:"العنوان", c_hours:"مواعيد العمل", cFormT:"أرسل لنا رسالة",
  ph_phone:"يُضاف رقم الهاتف", ph_email:"يُضاف البريد الإلكتروني", ph_hours:"تُضاف مواعيد العمل",
  ctaT:"لنبدأ مشروعك القادم", ctaP:"شاركنا تفاصيل مشروعك، ودعنا نحوّل رؤيتك إلى تشطيب يليق بالمكان.",
  footP:"تشطيبات داخلية بمختلف أنواعها، مع تخصص مميز في أعمال الرخام.", footLinks:"روابط سريعة", footContact:"بيانات التواصل", footLoc:"القاهرة – جمهورية مصر العربية", rights:"جميع الحقوق محفوظة",
  instT:"ثبّت تطبيق إعمار", instBtn:"تثبيت", instAnd:"أضِف التطبيق إلى شاشتك الرئيسية للوصول السريع.", instIos:"اضغط زر المشاركة ⬆︎ ثم «إضافة إلى الشاشة الرئيسية».", installApp:"تثبيت التطبيق",
  scopeK:"نطاق الأعمال", relatedK:"خدمات مرتبطة", relatedT:"قد يهمك أيضاً", byTypeK:"حسب نوع المشروع", byTypeT:"تشطيب حسب نوع المساحة", nfT:"الصفحة غير موجودة", nfP:"يبدو أن الرابط غير صحيح أو أن الصفحة نُقلت.",
  msgQuote:"طلب عرض سعر — موقع إعمار", msgContact:"رسالة من موقع إعمار",
  metaDesc:"إعمار للمقاولات العامة والتوريدات – القاهرة، مصر. تشطيبات داخلية بمختلف أنواعها مع تخصص مميز في أعمال الرخام والجرانيت.",
  titleSuffix:"إعمار للمقاولات العامة والتوريدات", titleHome:"إعمار للمقاولات العامة والتوريدات | تشطيبات داخلية وأعمال الرخام – القاهرة"
},
en:{
  skip:"Skip to content", brand:"Emaar", brandFull:"Emaar General Contracting & Supplies", langSwitch:"العربية",
  nav_home:"Home", nav_about:"About Us", nav_services:"Services", nav_marble:"Marble Works", nav_projects:"Projects", nav_why:"Why Emaar?", nav_quote:"Request a Quote", nav_contact:"Contact",
  ctaQuote:"Request a Quote", ctaWorks:"View Our Work", ctaMarble:"Explore Marble Works", chatWa:"Chat with us on WhatsApp",
  heroEyebrow:"The Luxury of Marble • Precise Execution", heroTitle:"Interior Finishing &amp;<br><em>Marble</em> Works in Cairo",
  heroLead:"Emaar General Contracting & Supplies — your partner for interior finishing of every kind, with a distinctive specialty in marble works. Based in Cairo.",
  badgeT:"Marble Specialists", badgeS:"From material selection to the final polish",
  aboutK:"About Emaar", introT:"Finishes worthy of the space, marble that defines it",
  introP1:"Emaar General Contracting & Supplies is an Egyptian company based in Cairo, working in interior finishing of all kinds, with a distinctive specialty in marble works.",
  introP2:"We believe finishing quality shows in the details: vein layout, precise joints, clean corners and a flawless final polish.",
  ticks:["Complete interior finishing","Distinctive marble & granite specialty","Supply of finishing materials"],
  moreAbout:"Learn more about us",
  servicesK:"Our Services", servicesT:"Integrated Finishing Solutions", servicesS:"A range of interior finishing services, led by our specialty in marble and granite works.",
  more:"Details", allServices:"All services",
  marbleK:"Our Specialty", marbleFeatT:"Marble — where details make the difference", marbleFeatP:"Every marble slab is unique in its veins and tones, and we handle it with care from selection to the final polish.",
  marbleTicks:["Tone matching & vein layout","Precise measuring & installation","Grinding, polishing & sealing"],
  swNote:"Images shown are illustrative material backgrounds to be replaced with real photos. Material is selected per project.",
  projectsK:"Our Work", projectsT:"Selected Projects", allProjects:"All projects", viewProject:"View project", sample:"Sample",
  processK:"How We Work", processT:"From Idea to Handover",
  whyK:"Why Emaar?", whyT:"What sets your experience with us apart",
  aboutHeroP:"An Egyptian general contracting & supplies company specialising in interior finishing and marble works.",
  aboutT:"Emaar General Contracting & Supplies",
  aboutP1:"Emaar General Contracting & Supplies is based in Cairo, Egypt, and works in interior finishing of all kinds, with a distinctive specialty in marble works.",
  aboutP2:"We see good finishing as starting with understanding the space and its owner's needs, then selecting the right material, through to precise execution that respects every detail.",
  aboutP3:"We aim to make every experience with Emaar clear and comfortable: an itemised quotation, ongoing communication, and commitment to what is agreed.",
  vmK:"Vision & Mission", vmT:"What We Believe In",
  marbleHeroP:"Our distinctive specialty: marble and granite works for floors, stairs, walls and surfaces.",
  appsK:"Applications", appsT:"Where We Use Marble", appsS:"Multiple marble and granite applications across residential, commercial and office spaces.",
  matK:"Materials", matT:"Marble & Granite Samples", matS:"Examples of common marble and granite types; the material is agreed and approved according to each project.",
  finK:"Surface Finish", finT:"Marble Surface Finishes",
  mStepsK:"Execution Stages", mStepsT:"The Journey of Marble in Your Project",
  projectsHeroP:"A gallery of Emaar's interior finishing and marble works.", filterAll:"All",
  pd_cat:"Category", pd_loc:"Location", pd_area:"Area", pd_year:"Year", pd_scope:"Scope of Work", pd_about:"About the Project", pd_gallery:"Gallery", pd_prev:"Previous project", pd_next:"Next project", pd_similar:"Have a similar project?", pd_similarP:"Send us your project details and we'll get back to you with a quotation.", m2:"m²", tbd:"To be added", notFound:"Project not found",
  whyHeroP:"Reasons that make Emaar the right choice for your next finishing project.",
  faqK:"FAQ", faqT:"Quick Answers", faqS:"Didn't find your answer? Contact us directly — we're happy to help.",
  quoteHeroP:"Share your project details and we'll get in touch to prepare a suitable quotation.",
  f_name:"Name", f_phone:"Phone / WhatsApp", f_email:"Email", f_loc:"Project location (city / area)", f_type:"Project type", f_state:"Unit condition", f_area:"Approximate area (m²)", f_time:"Expected start", f_services:"Required works", f_details:"Additional details", f_message:"Your message", choose:"Choose…",
  e_name:"Please enter your name", e_phone:"Please enter a valid phone number", e_email:"Invalid email address", e_select:"Please choose a project type", e_services:"Select at least one item", e_msg:"Please write your message",
  sendWa:"Send via WhatsApp", sendMail:"Send via Email", sending:"Sending…",
  formHint:"Submitting opens WhatsApp with a ready message containing your request details.",
  okT:"Your request is ready", okT2:"Thank you for reaching out", okP:"We'll get back to you as soon as possible to follow up.", okNew:"New request", okNew2:"New message",
  qAsideT:"How we prepare your quote", qAsideP:"The clearer the details, the more accurate the quotation.",
  qSteps:["We review your request","We contact you to complete the details","We schedule a site visit if needed","We send you an itemised quotation"],
  contactHeroP:"We're happy to hear from you — for enquiries or to discuss your project.",
  c_phone:"Phone", c_wa:"WhatsApp", c_email:"Email", c_addr:"Address", c_hours:"Working Hours", cFormT:"Send us a message",
  ph_phone:"Phone number to be added", ph_email:"Email to be added", ph_hours:"Hours to be added",
  ctaT:"Let's Start Your Next Project", ctaP:"Share your project details and let us turn your vision into a finish worthy of the space.",
  footP:"Interior finishing of every kind, with a distinctive specialty in marble works.", footLinks:"Quick Links", footContact:"Contact Details", footLoc:"Cairo, Egypt", rights:"All rights reserved",
  instT:"Install the Emaar app", instBtn:"Install", instAnd:"Add the app to your home screen for quick access.", instIos:"Tap the Share button ⬆︎ then “Add to Home Screen”.", installApp:"Install app",
  scopeK:"Scope of Work", relatedK:"Related Services", relatedT:"You may also need", byTypeK:"By Project Type", byTypeT:"Finishing by type of space", nfT:"Page not found", nfP:"The link may be wrong or the page may have moved.",
  msgQuote:"Quotation Request — Emaar Website", msgContact:"Message from Emaar Website",
  metaDesc:"Emaar General Contracting & Supplies – Cairo, Egypt. Interior finishing of every kind with a distinctive specialty in marble and granite works.",
  titleSuffix:"Emaar General Contracting & Supplies", titleHome:"Emaar General Contracting & Supplies | Interior Finishing & Marble Works – Cairo"
}};

/* ===================== SEO per page (من خطة الكلمات المفتاحية docs/seo-keyword-plan.md) ===================== */
const SEO = {
  ar:{
    home:["شركة تشطيبات وأعمال رخام في القاهرة الجديدة | إعمار للمقاولات","إعمار للمقاولات: تشطيب شقق وفلل وتوريد وتركيب الرخام والجرانيت في القاهرة. معاينة وعرض سعر مفصل. اطلب عرضك عبر واتساب."],
    about:["من نحن — إعمار للمقاولات العامة والتوريدات بالقاهرة","تعرّف على إعمار للمقاولات العامة والتوريدات: شركة مقرها القاهرة متخصصة في التشطيبات الداخلية وأعمال الرخام والجرانيت."],
    services:["خدمات تشطيب شقق وفلل ومكاتب في القاهرة | إعمار","تشطيب شقق وفلل ومكاتب: رخام وجرانيت، أرضيات، أسقف جبس بورد، دهانات وتكسيات حوائط، بعرض سعر بالبند."],
    marble:["توريد وتركيب رخام وجرانيت في القاهرة | إعمار","تركيب رخام أرضيات وسلالم وحوائط ومطابخ بدقة في التوزيع والتلميع. رخام مصري ومستورد باختيارك. اطلب معاينة الآن."],
    projects:["معرض أعمال الرخام والتشطيبات — مشروعات إعمار","مشروعات إعمار في التشطيبات الداخلية وأعمال الرخام: شقق، فلل، مكاتب ومعارض."],
    why:["لماذا إعمار؟ تخصص في الرخام ووضوح في التسعير | إعمار","تخصص حقيقي في الرخام، اهتمام بالتفاصيل، عرض سعر مفصل والتزام بالمواعيد. أسئلة شائعة عن التشطيب وعروض الأسعار."],
    quote:["اطلب عرض سعر تشطيب أو تركيب رخام | إعمار للمقاولات","ابعت تفاصيل مشروعك: نوع الوحدة والمساحة والأعمال المطلوبة، واستلم عرض سعر مفصل لتشطيب أو تركيب رخام في القاهرة."],
    contact:["تواصل مع إعمار للمقاولات — القاهرة","تواصل مع إعمار للمقاولات العامة والتوريدات عبر واتساب أو الهاتف أو البريد لمناقشة مشروع التشطيب أو أعمال الرخام."]
  },
  en:{
    home:["Interior Finishing & Marble Works in Cairo | Emaar General Contracting","Emaar General Contracting: apartment & villa finishing and marble and granite supply & installation in Cairo. Itemised quotes via WhatsApp."],
    about:["About Emaar General Contracting & Supplies — Cairo","Emaar General Contracting & Supplies is a Cairo-based company specialising in interior finishing and marble and granite works."],
    services:["Apartment, Villa & Office Finishing in Cairo | Emaar","Marble & granite, flooring, gypsum ceilings, painting and wall cladding — with an itemised quotation."],
    marble:["Marble Installation Cairo — Supply & Installation | Emaar","Marble floors, stairs, wall cladding and countertops with precise layout and polishing. Egyptian and imported marble."],
    projects:["Marble & Finishing Projects — Emaar Portfolio","Emaar interior finishing and marble projects: apartments, villas, offices and showrooms."],
    why:["Why Emaar? Marble Specialists in Cairo | Emaar","True marble specialty, attention to detail, transparent pricing and commitment to schedule."],
    quote:["Request a Finishing or Marble Quote | Emaar","Send your project details and receive an itemised quotation for finishing or marble works in Cairo."],
    contact:["Contact Emaar General Contracting — Cairo","Contact Emaar via WhatsApp, phone or email to discuss your finishing or marble project."]
  }
};

/* ===================== Icons ===================== */
const I = {
  marble:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="5" y="5" width="22" height="22"/><path d="M5 14c5-1 7 3 11 2s5-6 11-5M11 27c1-5 5-6 6-10M5 21c3 0 4 2 7 1"/></svg>',
  floor:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 22l12-7 12 7-12 7z"/><path d="M10 18.5l12 7M22 18.5l-12 7M16 15V4M12 7l4-3 4 3"/></svg>',
  paint:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="5" y="5" width="19" height="7"/><path d="M24 8.5h3v7H15v4M13 19.5h4V28h-4z"/></svg>',
  ceiling:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 6h26M6 6v5h20V6M10 11v3h12v-3"/><path d="M16 14v4M12 22a4 4 0 0 0 8 0z"/><path d="M16 26v2"/></svg>',
  wall:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="4" y="4" width="24" height="24"/><path d="M4 12h24M4 20h24M12 4v8M20 12v8M12 20v8"/></svg>',
  supply:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 9h16v13H3zM19 13h6l4 5v4H19z"/><circle cx="9" cy="24" r="2.5"/><circle cx="24" cy="24" r="2.5"/></svg>',
  key:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="10" cy="16" r="5"/><path d="M15 16h14M24 16v5M28 16v4"/></svg>',
  detail:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="14" cy="14" r="8"/><path d="M20 20l8 8M10 14h8M14 10v8"/></svg>',
  doc:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M7 3h13l6 6v20H7z"/><path d="M20 3v6h6M11 15h11M11 20h11M11 25h7"/></svg>',
  clock:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><circle cx="16" cy="16" r="12"/><path d="M16 9v7l5 3"/></svg>',
  chat:'<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 6h24v16H13l-6 5v-5H4z"/><path d="M10 12h12M10 16h8"/></svg>',
  phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/></svg>',
  pin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  time:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  arrow:'<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
  wa:'<path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.1-1.3A9.9 9.9 0 1 0 12.04 2zm0 18.1a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .8.8-2.95-.2-.3a8.2 8.2 0 1 1 6.9 3.78zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.17 3.68c1.55.67 2.16.73 2.93.61.47-.07 1.46-.6 1.66-1.17.2-.58.2-1.07.15-1.17-.06-.1-.22-.16-.47-.28z"/>',
  facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.3 2 10.5 3.6 10.5 6v2H8v3h2.5v11H14V11h2.6l.4-3z"/></svg>',
  instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  linkedin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 9h3v12H3zM9 9h2.9v1.7c.4-.8 1.4-1.9 3.3-1.9 3.2 0 3.8 2.1 3.8 4.8V21h-3v-6.6c0-1.6 0-3.5-2.1-3.5s-2.4 1.7-2.4 3.4V21H9z"/></svg>',
  tiktok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2.1-2.8V9.1a6.3 6.3 0 1 0 5.4 6.2V8.6a7.7 7.7 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.7z"/></svg>',
  youtube:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z"/></svg>'
};

/* ===================== Procedural marble (no external images) ===================== */
const MARBLE = {
  carrara:  {base:"#F3F1EC", cloud:[205,201,194], v1:[122,118,112], v2:[168,163,156], f:"0.0026 0.0072", op:.95},
  calacatta:{base:"#F6F3EC", cloud:[226,214,193], v1:[150,122,84],  v2:[196,176,142], f:"0.0022 0.0060", op:.95},
  crema:    {base:"#E6D9C2", cloud:[214,196,163], v1:[176,152,112], v2:[244,236,220], f:"0.0030 0.0080", op:.7},
  nero:     {base:"#1E1E1C", cloud:[46,45,41],    v1:[226,220,208], v2:[182,155,120], f:"0.0024 0.0066", op:.9},
  emperador:{base:"#59412F", cloud:[112,84,62],   v1:[222,198,166], v2:[60,42,30],    f:"0.0034 0.0090", op:.85},
  galala:   {base:"#ECE2CF", cloud:[222,206,178], v1:[196,174,136], v2:[250,245,234], f:"0.0032 0.0085", op:.75},
  granite:  {base:"#5B5853", granite:true}
};
const _mc = {};
function marble(v, seed){
  seed = seed || 1; const k = v + seed; if (_mc[k]) return _mc[k];
  const m = MARBLE[v] || MARBLE.carrara; let s;
  const c = a => (a/255).toFixed(3);
  if (m.granite){
    s = `<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${seed}'/><feColorMatrix values='0 0 0 0 .1  0 0 0 0 .1  0 0 0 0 .09  2.4 0 0 0 -1.2'/></filter><filter id='w'><feTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='2' seed='${seed+9}'/><feColorMatrix values='0 0 0 0 .86  0 0 0 0 .84  0 0 0 0 .8  0 3 0 0 -1.85'/></filter><filter id='r'><feTurbulence type='fractalNoise' baseFrequency='0.55' numOctaves='1' seed='${seed+3}'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .32  0 0 0 0 .26  0 0 3 0 -1.9'/></filter><rect width='600' height='600' fill='${m.base}'/><rect width='600' height='600' filter='url(#g)'/><rect width='600' height='600' filter='url(#w)'/><rect width='600' height='600' filter='url(#r)'/></svg>`;
  } else {
    const band = (n, at) => { const a = Array(n).fill(0); a[at] = 1; return a.join(' '); };
    s = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='800' viewBox='0 0 800 800'>
<filter id='c' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.004' numOctaves='4' seed='${seed}'/><feColorMatrix values='0 0 0 0 ${c(m.cloud[0])}  0 0 0 0 ${c(m.cloud[1])}  0 0 0 0 ${c(m.cloud[2])}  1.8 0 0 0 -0.75'/></filter>
<filter id='a' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${m.f}' numOctaves='6' seed='${seed+2}'/><feComponentTransfer><feFuncR type='table' tableValues='${band(41,20)}'/></feComponentTransfer><feColorMatrix values='0 0 0 0 ${c(m.v1[0])}  0 0 0 0 ${c(m.v1[1])}  0 0 0 0 ${c(m.v1[2])}  ${m.op} 0 0 0 0'/><feGaussianBlur stdDeviation='0.5'/></filter>
<filter id='b' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${m.f}' numOctaves='5' seed='${seed+7}'/><feComponentTransfer><feFuncR type='table' tableValues='${band(31,14)}'/></feComponentTransfer><feColorMatrix values='0 0 0 0 ${c(m.v2[0])}  0 0 0 0 ${c(m.v2[1])}  0 0 0 0 ${c(m.v2[2])}  0.55 0 0 0 0'/><feGaussianBlur stdDeviation='1.1'/></filter>
<rect width='800' height='800' fill='${m.base}'/><rect width='800' height='800' filter='url(#c)'/>
<g transform='rotate(${(seed*37)%60 - 30} 400 400)'><rect x='-300' y='-300' width='1400' height='1400' filter='url(#b)'/><rect x='-300' y='-300' width='1400' height='1400' filter='url(#a)'/></g></svg>`;
  }
  return (_mc[k] = `url("data:image/svg+xml;utf8,${encodeURIComponent(s.replace(/\n/g,''))}")`);
}
function paintMarble(root){
  (root || document).querySelectorAll('[data-mb]').forEach(el => {
    if (el.dataset.painted) return;
    const key = el.dataset.imgKey, img = key && SITE.images[key];
    el.style.backgroundImage = img ? `url("${img}")` : marble(el.dataset.mb, +el.dataset.seed || 1);
    el.dataset.painted = 1;
  });
}

/* ===================== Helpers ===================== */
const Q = new URLSearchParams(location.search);
let LANG = Q.get('lang') || (document.documentElement.lang === 'en' ? 'en' : 'ar');
let PAGE = (document.body && document.body.dataset.page && document.body.dataset.page !== '__PAGE__') ? document.body.dataset.page : (Q.get('page') || 'home');
const t = k => (T[LANG][k] !== undefined ? T[LANG][k] : (T.ar[k] || k));
const L = o => (o && (o[LANG] || o.ar)) || '';
const $ = (s, r=document) => r.querySelector(s) || document.createElement('div'); /* عنصر بديل لو القسم مش موجود في الصفحة */
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const digits = s => String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
const waNum = () => digits(SITE.whatsapp || '').replace(/\D/g, '');
const waLink = (text) => { const n = waNum(); const q = text ? `?text=${encodeURIComponent(text)}` : ''; return n ? `https://wa.me/${n}${q}` : `https://wa.me/${q}`; };
const svcName = id => { const s = SERVICES.find(x => x.id === id); return s ? s[LANG].t : id; };
const ROUTES = ['home','about','services','marble','projects','why','quote','contact'];

/* ===================== Pages & URLs ===================== */
/* كل صفحة لها رابط حقيقي. SITE.root = مسار الموقع ("/-/" على GitHub Pages، و"/" عند ربط دومين خاص). */
const PAGES = {
  home:      { p:'',                              v:'home' },
  about:     { p:'about/',                        v:'about' },
  services:  { p:'services/',                     v:'services' },
  marble:    { p:'marble/',                       v:'marble' },
  stairs:    { p:'marble/stairs/',                v:'detail', parent:'marble' },
  kitchen:   { p:'marble/kitchen-countertops/',   v:'detail', parent:'marble' },
  cladding:  { p:'marble/wall-cladding/',         v:'detail', parent:'marble' },
  apartment: { p:'services/apartment-finishing/', v:'detail', parent:'services' },
  villa:     { p:'services/villa-finishing/',     v:'detail', parent:'services' },
  office:    { p:'services/office-fit-out/',      v:'detail', parent:'services' },
  commercial:{ p:'services/commercial-fit-out/',  v:'detail', parent:'services' },
  gypsum:    { p:'services/gypsum-board/',        v:'detail', parent:'services' },
  flooring:  { p:'services/flooring/',            v:'detail', parent:'services' },
  painting:  { p:'services/painting/',            v:'detail', parent:'services' },
  supplies:  { p:'supplies/',                     v:'detail', parent:'services' },
  projects:  { p:'projects/',                     v:'projects' },
  why:       { p:'why-emaar/',                    v:'why' },
  quote:     { p:'quote/',                        v:'quote' },
  contact:   { p:'contact/',                      v:'contact' },
  notfound:  { p:'404.html',                      v:'notfound' }
};
PROJECTS.forEach(pr => { PAGES['project:' + pr.id] = { p:`projects/${pr.id}/`, v:'project', parent:'projects', id:pr.id }; });
const NAV = ['home','about','services','marble','projects','why','quote','contact'];
const href = (key, lang) => { const pg = PAGES[key] || PAGES.home; return SITE.root + ((lang || LANG) === 'en' ? 'en/' : '') + pg.p; };
const SVC_PAGE = { marble:'marble', floors:'flooring', paint:'painting', ceilings:'gypsum', walls:'cladding', supply:'supplies', turnkey:'apartment' };

/* ===================== Detail pages content ===================== */
const DETAILS = {
  stairs: { mb:'crema', seed:4, steps:'marble', related:['marble','cladding','villa'],
    ar:{ h1:"تركيب رخام السلالم", nav:"رخام السلالم",
      intro:"تركيب رخام السلالم للفلل والعمارات والدوبلكس: النائم والقائم والبسطات والوزرات، بتشطيب نظيف ودقة في المقاسات والمناسيب.",
      scopeT:"رخام سلالم بتفاصيل مدروسة",
      body:["السلم من أكثر الأماكن التي تظهر فيها جودة تركيب الرخام؛ فأي اختلاف في ارتفاع الدرجات أو في معالجة الحواف والبسطات يظهر بوضوح. لذلك نبدأ برفع مقاسات السلم بدقة قبل تحديد الكميات.","يتم الاتفاق على نوع الرخام وشكل الحافة (البروفيل) والوزرات قبل التنفيذ، مع مراعاة طبيعة الاستخدام: سلم داخلي في فيلا يختلف عن سلم عمارة عليه حركة يومية."],
      points:["النائم والقائم (الدرجات والقوائم)","البسطات","الوزرات والجوانب","تشكيل الحواف حسب التصميم","الجلي والتلميع النهائي"],
      faq:[["ما المعلومات المطلوبة لتسعير رخام السلم؟","عدد الدرجات وعرض السلم وأطوال النائم والقائم ومقاسات البسطات، مع صورة للسلم في حالته الحالية ونوع الرخام المفضل إن وُجد."],["هل يمكن تركيب الرخام على سلم قديم؟","يتحدد ذلك بعد المعاينة وفق حالة السلم والمناسيب الحالية، ويُوضَّح ما يلزم من أعمال تجهيز في عرض السعر."],["أي أنواع الرخام تناسب السلالم؟","يُراعى في السلالم تحمّل الاحتكاك ومقاومة الانزلاق إلى جانب الشكل، ويتم اختيار الخامة ونوع التشطيب السطحي بالاتفاق مع العميل حسب طبيعة الاستخدام."]] },
    en:{ h1:"Marble Staircase Installation", nav:"Marble Stairs",
      intro:"Marble staircases for villas, buildings and duplexes: treads, risers, landings and skirting, with clean finishing and precise dimensions and levels.",
      scopeT:"Marble stairs, carefully detailed",
      body:["Stairs are where marble installation quality shows most: any variation in step height or in edge and landing details is immediately visible. That's why we start by measuring the staircase precisely before quantities are set.","The marble type, edge profile and skirting are agreed before work starts, taking the use into account: an interior villa staircase differs from a building staircase with daily traffic."],
      points:["Treads and risers","Landings","Skirting and sides","Edge profiles to design","Final grinding and polishing"],
      faq:[["What information is needed to price marble stairs?","The number of steps, stair width, tread and riser lengths and landing sizes, with a photo of the staircase as it is now and your preferred marble if any."],["Can marble be installed on an existing staircase?","That is decided after a site visit based on the staircase's condition and current levels; any preparation needed is stated in the quotation."],["Which marble types suit staircases?","Stairs need resistance to wear and slipping as well as good looks; the material and surface finish are agreed with the client according to the use."]] } },

  kitchen: { mb:'nero', seed:8, steps:'marble', related:['marble','supplies','apartment'],
    ar:{ h1:"رخام وجرانيت المطابخ", nav:"رخام المطابخ",
      intro:"أسطح مطابخ من الرخام والجرانيت بمقاسات دقيقة، وفتحات الحوض والبوتاجاز، وتشطيب الحواف حسب التصميم.",
      scopeT:"سطح مطبخ عملي بمظهر فاخر",
      body:["يتعرض سطح المطبخ يومياً للحرارة والمياه والخدش، لذلك لا يكون اختيار الخامة من أجل الشكل فقط. الجرانيت غالباً الأنسب للاستخدام الكثيف، والرخام يُختار لمظهره مع مراعاة حاجته إلى عناية أكبر.","تُعتمد المقاسات النهائية بعد تركيب وحدات المطبخ، وتُحدد أماكن الفتحات بالتنسيق مع مقاسات الحوض والبوتاجاز الفعلية."],
      points:["أسطح المطابخ والجزر (Island)","فتحات الحوض والبوتاجاز","تشكيل الحواف","ظهر المطبخ (Backsplash)","المعالجة والحماية النهائية"],
      faq:[["رخام أم جرانيت للمطبخ؟","الجرانيت أكثر تحملاً للخدش والحرارة ويناسب الاستخدام اليومي الكثيف، بينما يُختار الرخام لمظهره مع حاجته إلى عناية أكبر. نوضح الفرق بالعينات قبل الاختيار."],["متى يتم أخذ المقاسات؟","بعد تركيب وحدات المطبخ السفلية، لضمان دقة المقاسات وأماكن الفتحات."],["هل يمكنني اختيار اللون بنفسي؟","نعم، يتم الاتفاق على الخامة واللون واعتمادهما مع العميل قبل التنفيذ."]] },
    en:{ h1:"Marble & Granite Kitchen Countertops", nav:"Kitchen Countertops",
      intro:"Marble and granite kitchen countertops cut to precise dimensions, with sink and hob cut-outs and edges finished to design.",
      scopeT:"A practical worktop with a luxurious look",
      body:["A kitchen worktop faces heat, water and scratches every day, so the material isn't chosen for looks alone. Granite usually suits heavy use best, while marble is chosen for its appearance and needs more care.","Final measurements are taken after the kitchen units are installed, and cut-outs are positioned to the actual sink and hob sizes."],
      points:["Countertops and islands","Sink and hob cut-outs","Edge profiles","Backsplash","Final sealing and protection"],
      faq:[["Marble or granite for the kitchen?","Granite is more resistant to scratches and heat and suits heavy daily use; marble is chosen for its look and needs more care. We show the difference with samples before you choose."],["When are measurements taken?","After the base kitchen units are installed, to ensure accurate dimensions and cut-out positions."],["Can I choose the colour myself?","Yes — the material and colour are agreed and approved with you before work starts."]] } },

  cladding: { mb:'calacatta', seed:6, steps:'marble', related:['marble','stairs','villa'],
    ar:{ h1:"تكسية الحوائط بالرخام", nav:"تكسية الحوائط",
      intro:"تكسيات رخام للاستقبال والمداخل وحوائط التلفزيون والحمامات، مع مطابقة العروق بين الألواح (Book-match) لإطلالة متصلة.",
      scopeT:"حوائط تُعرِّف المكان",
      body:["تعتمد تكسية الحائط بالرخام على التوزيع قبل التركيب؛ فترتيب الألواح واتجاه العروق ومكان الفواصل هو ما يحدد شكل الحائط النهائي.","تُحدد طريقة التثبيت المناسبة حسب مساحة الحائط وسُمك الألواح وطبيعة المكان."],
      points:["حوائط الاستقبال والريسبشن","حوائط التلفزيون والبانوهات","المداخل والممرات","حوائط الحمامات","مطابقة العروق (Book-match)"],
      faq:[["ما المقصود بمطابقة العروق Book-match؟","ترتيب لوحين متتاليين من نفس الكتلة كصورة مرآة، فتظهر العروق متصلة ومتماثلة على الحائط."],["هل تصلح التكسية للحمامات؟","نعم، مع اختيار الخامة والتشطيب السطحي المناسبين للرطوبة ومعالجة الفواصل."],["كيف يتم تسعير التكسية؟","حسب مساحة الحائط ونوع الرخام وطريقة التوزيع والتفاصيل مثل الحواف والإضاءة المدمجة."]] },
    en:{ h1:"Marble Wall Cladding", nav:"Wall Cladding",
      intro:"Marble cladding for receptions, entrances, TV walls and bathrooms, with book-matched slabs for a continuous look.",
      scopeT:"Walls that define a space",
      body:["Marble wall cladding depends on the layout before installation: slab arrangement, vein direction and joint positions determine the final look of the wall.","The right fixing method is chosen according to wall area, slab thickness and the nature of the space."],
      points:["Reception walls","TV walls and feature panels","Entrances and corridors","Bathroom walls","Book-matched veining"],
      faq:[["What does book-matching mean?","Two consecutive slabs from the same block are laid as mirror images, so the veins appear continuous and symmetrical across the wall."],["Is marble cladding suitable for bathrooms?","Yes, with a material and surface finish suited to humidity and properly treated joints."],["How is cladding priced?","By wall area, marble type, layout method and details such as edges and integrated lighting."]] } },

  apartment: { mb:'carrara', seed:12, steps:'general', related:['villa','flooring','gypsum'],
    ar:{ h1:"تشطيب شقق في القاهرة", nav:"تشطيب الشقق",
      intro:"تشطيب شقق متكامل أو نصف تشطيب أو تجديد: أرضيات، رخام، أسقف جبس بورد، دهانات وتكسيات، بجدول زمني واضح وعرض سعر بالبند.",
      scopeT:"من الحالة الحالية حتى التسليم",
      body:["نبدأ بفهم حالة الشقة: على الطوب أو نصف تشطيب أو تجديد، ثم نحدد البنود المطلوبة ونرتبها في جدول زمني متفق عليه.","يكون عرض السعر مفصلاً لكل بند، وتُعتمد الخامات مع العميل قبل البدء."],
      points:["أعمال الرخام والجرانيت","الأرضيات: بورسلين وسيراميك وباركيه","أسقف جبس بورد وإضاءة مخفية","الدهانات والديكورات","تكسيات الحوائط","التنسيق بين البنود حتى التسليم"],
      faq:[["كيف تُحسب تكلفة تشطيب الشقة؟","تعتمد على المساحة وحالة الوحدة ومستوى الخامات والبنود المطلوبة؛ لذلك نقدم عرض سعر بالبند بعد المعاينة."],["هل يمكن تنفيذ بنود معينة فقط؟","نعم، يمكن تنفيذ التشطيب كاملاً أو بنود محددة حسب احتياجك."],["هل تُعتمد الخامات قبل التنفيذ؟","نعم، يتم الاتفاق على الخامات واعتمادها مع العميل قبل البدء في كل بند."]] },
    en:{ h1:"Apartment Finishing in Cairo", nav:"Apartment Finishing",
      intro:"Full or semi finishing and renovation of apartments: flooring, marble, gypsum ceilings, painting and cladding, with a clear schedule and an itemised quotation.",
      scopeT:"From current condition to handover",
      body:["We start by understanding the apartment's condition — core & shell, semi-finished or renovation — then define the required items and arrange them in an agreed schedule.","The quotation is itemised, and materials are approved with the client before work starts."],
      points:["Marble and granite works","Flooring: porcelain, ceramic and parquet","Gypsum ceilings and concealed lighting","Painting and décor","Wall cladding","Coordinating all items to handover"],
      faq:[["How is the cost of finishing an apartment calculated?","It depends on area, unit condition, material level and required items — so we provide an itemised quote after a site visit."],["Can you carry out specific items only?","Yes — full finishing or selected items, depending on your needs."],["Are materials approved before work?","Yes, materials are agreed and approved with the client before each item starts."]] } },

  villa: { mb:'galala', seed:14, steps:'general', related:['stairs','cladding','apartment'],
    ar:{ h1:"تشطيب الفلل والدوبلكس", nav:"تشطيب الفلل",
      intro:"تشطيب فلل ودوبلكس بخامات فاخرة وتخصص في الرخام: السلالم والمداخل والأرضيات وتكسيات الحوائط، مع متابعة المشروع حتى التسليم.",
      scopeT:"تشطيب فاخر بتفاصيل متقنة",
      body:["تجمع الفلل والدوبلكس عناصر كثيرة: سلالم ومداخل وصالات واسعة، وهي المساحات التي يظهر فيها الرخام بأفضل صورة.","نرتب البنود ونتابع التنفيذ وفق جدول زمني متفق عليه، مع تواصل مستمر مع المالك أو الاستشاري."],
      points:["رخام السلالم والمداخل","أرضيات الصالات والاستقبال","تكسيات الحوائط والبانوهات","الأسقف والإضاءة المخفية","الدهانات والتشطيبات الديكورية","التنسيق بين البنود"],
      faq:[["هل يمكن التنفيذ وفق تصميم مكتب استشاري؟","نعم، يمكن التنفيذ وفق المخططات والمواصفات المعتمدة من التصميم."],["هل يمكن تقسيم التنفيذ على مراحل؟","يمكن الاتفاق على تنفيذ المشروع على مراحل حسب الأولويات والجدول المناسب لك."],["كيف أبدأ؟","أرسل تفاصيل الفيلا والمساحة والأعمال المطلوبة من صفحة «اطلب عرض سعر»، وسنتواصل معك."]] },
    en:{ h1:"Villa & Duplex Finishing", nav:"Villa Finishing",
      intro:"Luxury villa and duplex finishing with a marble specialty: staircases, entrances, floors and wall cladding, with project follow-up to handover.",
      scopeT:"Luxury finishing, precisely detailed",
      body:["Villas and duplexes bring together many elements — staircases, entrances and large halls — the spaces where marble shows at its best.","We sequence the items and follow up execution to an agreed schedule, with ongoing communication with the owner or consultant."],
      points:["Staircase and entrance marble","Hall and reception floors","Wall cladding and panels","Ceilings and concealed lighting","Painting and decorative finishes","Coordinating all items"],
      faq:[["Can you work to a consultant's design?","Yes — execution can follow the approved drawings and specifications."],["Can the work be split into phases?","Phasing can be agreed according to your priorities and timeline."],["How do I start?","Send the villa details, area and required works from the “Request a Quote” page and we'll get in touch."]] } },

  office: { mb:'carrara', seed:16, steps:'general', related:['commercial','gypsum','flooring'],
    ar:{ h1:"تشطيب المكاتب والمقار الإدارية", nav:"تشطيب المكاتب",
      intro:"تشطيب مقار إدارية ومكاتب: أسقف معلقة، أرضيات، تكسيات ورخام للاستقبال، بالتزام بالمواصفات المعتمدة.",
      scopeT:"مساحة عمل تعكس هوية الشركة",
      body:["في المقار الإدارية يجتمع الشكل مع الوظيفة: استقبال يعكس هوية الشركة، ومساحات عمل عملية، وأسقف تستوعب الإضاءة والتكييف.","نلتزم بالمخططات والمواصفات المعتمدة، وننسق مواعيد التنفيذ بما يناسب طبيعة المبنى."],
      points:["رخام وتكسيات الاستقبال","الأسقف المعلقة","الأرضيات","الدهانات","التنسيق مع المخططات المعتمدة"],
      faq:[["هل يمكن العمل وفق اشتراطات المالك أو إدارة المبنى؟","نعم، يتم التنفيذ وفق المواصفات والاشتراطات المعتمدة."],["هل تشمل الأعمال تجهيز الأسقف للإضاءة والتكييف؟","تُجهز الأسقف المعلقة بأماكن الإضاءة وفتحات التكييف وفق المخططات."],["كيف يُحسب عرض السعر؟","حسب المساحة والبنود والخامات المعتمدة، بعرض سعر مفصل لكل بند."]] },
    en:{ h1:"Office & Headquarters Fit-Out", nav:"Office Fit-Out",
      intro:"Fit-out of offices and administrative headquarters: suspended ceilings, flooring, reception cladding and marble, to approved specifications.",
      scopeT:"A workspace that reflects your brand",
      body:["Offices combine form and function: a reception that reflects the company's identity, practical work areas and ceilings that accommodate lighting and air-conditioning.","We follow the approved drawings and specifications and coordinate work times to suit the building."],
      points:["Reception marble and cladding","Suspended ceilings","Flooring","Painting","Coordination with approved drawings"],
      faq:[["Can you work to landlord or building management requirements?","Yes — work follows the approved specifications and requirements."],["Do ceilings include provisions for lighting and AC?","Suspended ceilings are prepared with lighting positions and AC openings according to the drawings."],["How is the quotation calculated?","By area, items and approved materials, with an itemised quotation."]] } },

  commercial: { mb:'emperador', seed:18, steps:'general', related:['office','flooring','cladding'],
    ar:{ h1:"تشطيب المحلات والمعارض والمطاعم", nav:"تشطيب المحلات",
      intro:"تشطيب محلات ومعارض تجارية ومطاعم وكافيهات، بخامات تتحمل الاستخدام اليومي وتفاصيل تُبرز هوية النشاط.",
      scopeT:"مساحات تجارية تجذب العميل",
      body:["المساحة التجارية جزء من تجربة العميل؛ لذلك نهتم بالخامات التي تجمع بين المظهر وتحمّل الحركة اليومية.","نراعي الجدول الزمني، لأن كل يوم تأخير في الافتتاح له تكلفة على النشاط."],
      points:["الكاونترات والواجهات الداخلية","أرضيات تتحمل الحركة","تكسيات الحوائط","الأسقف والإضاءة","أسطح الرخام والجرانيت"],
      faq:[["ما الخامات المناسبة للأرضيات التجارية؟","يُفضّل اختيار خامات تتحمل الحركة المستمرة وسهلة التنظيف، ويتم الاختيار حسب طبيعة النشاط."],["هل يمكن التنفيذ وفق هوية العلامة التجارية؟","نعم، وفق التصميم والمواصفات المعتمدة للعلامة."],["كم يستغرق التنفيذ؟","يتحدد حسب المساحة والبنود، ويُتفق على جدول زمني واضح قبل البدء."]] },
    en:{ h1:"Shop, Showroom & Restaurant Fit-Out", nav:"Commercial Fit-Out",
      intro:"Fit-out of shops, showrooms, restaurants and cafés, with materials built for daily use and details that express the brand.",
      scopeT:"Commercial spaces that draw customers in",
      body:["A commercial space is part of the customer experience, so we focus on materials that combine looks with resistance to daily traffic.","We respect the schedule, because every day of delayed opening costs the business."],
      points:["Counters and interior frontages","High-traffic flooring","Wall cladding","Ceilings and lighting","Marble and granite surfaces"],
      faq:[["Which materials suit commercial floors?","Materials that withstand constant traffic and are easy to clean; the choice depends on the business."],["Can you follow our brand identity?","Yes — according to the approved brand design and specifications."],["How long does it take?","It depends on area and items; a clear schedule is agreed before starting."]] } },

  gypsum: { mb:'galala', seed:22, steps:'general', related:['apartment','painting','office'],
    ar:{ h1:"أسقف الجبس بورد", nav:"أسقف الجبس بورد",
      intro:"أسقف معلقة من الجبس بورد، وكرانيش وتفاصيل جبسية، مع تجهيز أماكن الإضاءة المخفية والسبوتات.",
      scopeT:"أسقف تُكمل التصميم",
      body:["يخفي السقف المعلق التمديدات ويضيف طبقة للتصميم والإضاءة، ونجاحه يعتمد على استواء الهيكل ودقة معالجة الفواصل.","يتم تحديد التصميم ومستويات السقف وأماكن الإضاءة قبل التنفيذ."],
      points:["أسقف مستوية ومستويات متعددة","كرانيش وتفاصيل جبسية","تجهيز الإضاءة المخفية والسبوتات","معالجة الفواصل وتجهيز السطح للدهان"],
      faq:[["هل الجبس بورد مناسب للحمامات والمطابخ؟","يُستخدم في هذه الأماكن نوع مقاوم للرطوبة."],["هل يمكن تنفيذ تصميم معين للسقف؟","نعم، وفق التصميم المعتمد أو بالاتفاق على شكل السقف ومستوياته."],["متى يُنفذ السقف ضمن مراحل التشطيب؟","بعد انتهاء التمديدات داخل السقف وقبل مرحلة الدهانات النهائية."]] },
    en:{ h1:"Gypsum Board Ceilings", nav:"Gypsum Ceilings",
      intro:"Suspended gypsum board ceilings, cornices and gypsum details, with provisions for concealed lighting and spotlights.",
      scopeT:"Ceilings that complete the design",
      body:["A suspended ceiling hides services and adds a layer of design and lighting; its success depends on a level frame and well-treated joints.","The design, ceiling levels and lighting positions are set before work starts."],
      points:["Flat and multi-level ceilings","Cornices and gypsum details","Concealed lighting and spotlight provisions","Joint treatment and preparation for paint"],
      faq:[["Is gypsum board suitable for bathrooms and kitchens?","A moisture-resistant board is used in these areas."],["Can you build a specific ceiling design?","Yes — to the approved design or an agreed shape and levels."],["When are ceilings done in the finishing sequence?","After services inside the ceiling are complete and before final painting."]] } },

  flooring: { mb:'crema', seed:24, steps:'general', related:['marble','apartment','commercial'],
    ar:{ h1:"تركيب الأرضيات: بورسلين وسيراميك وباركيه", nav:"الأرضيات",
      intro:"تنفيذ الأرضيات بمختلف خاماتها مع ضبط المناسيب والتسوية والفواصل.",
      scopeT:"أرضيات مستوية بفواصل منتظمة",
      body:["تبدأ جودة الأرضيات قبل التركيب: تسوية الطبقات، وضبط المناسيب بين الغرف، وتوزيع البلاط من نقطة البداية الصحيحة.","تُختار الخامة حسب المكان: الرخام والبورسلين للصالات، والخامات المقاومة للماء للحمامات والمطابخ، والباركيه للغرف."],
      points:["تركيب البورسلين والسيراميك","الباركيه والأرضيات الخشبية","تجهيز الطبقات والتسوية","ضبط المناسيب بين المساحات","الوزرات والفواصل"],
      faq:[["رخام أم بورسلين للأرضيات؟","لكل منهما مزايا في الشكل والتكلفة والتحمل، ونوضح الفروق حسب المكان والميزانية."],["هل يمكن التركيب فوق أرضية قديمة؟","يتحدد ذلك بعد المعاينة وفق حالة الأرضية والمناسيب."],["كيف يتم التسعير؟","حسب المساحة ونوع الخامة وحالة الأرضية وأعمال التجهيز المطلوبة."]] },
    en:{ h1:"Flooring: Porcelain, Ceramic & Parquet", nav:"Flooring",
      intro:"Floors in a range of materials, with accurate levels, screeding and joints.",
      scopeT:"Level floors with even joints",
      body:["Floor quality starts before installation: levelling the base, matching levels between rooms and setting out tiles from the right starting point.","The material is chosen by space: marble and porcelain for halls, water-resistant materials for bathrooms and kitchens, and parquet for rooms."],
      points:["Porcelain and ceramic","Parquet and wood flooring","Screeding and levelling","Matching levels between spaces","Skirting and joints"],
      faq:[["Marble or porcelain for floors?","Each has advantages in look, cost and durability; we explain the differences for your space and budget."],["Can you lay over an existing floor?","That is decided after a site visit based on the floor's condition and levels."],["How is flooring priced?","By area, material, floor condition and the preparation needed."]] } },

  painting: { mb:'carrara', seed:26, steps:'general', related:['gypsum','apartment','cladding'],
    ar:{ h1:"الدهانات والديكورات", nav:"الدهانات",
      intro:"دهانات داخلية حديثة وورق حائط وتشطيبات ديكورية تُبرز طابع المكان.",
      scopeT:"ألوان وتشطيبات بلمسة نهائية نظيفة",
      body:["يعتمد التشطيب النهائي للدهان على تجهيز السطح: معالجة الشروخ والمعجون والصنفرة قبل طبقات الدهان.","تُعتمد الألوان ونوع الدهان قبل البدء، مع تجربة اللون على جزء من الحائط عند الحاجة."],
      points:["الدهانات الداخلية الحديثة","ورق الحائط","التشطيبات الديكورية الخاصة","تجهيز ومعالجة الأسطح"],
      faq:[["كم طبقة دهان يحتاج الحائط؟","يعتمد ذلك على حالة الحائط ونوع الدهان واللون، ويتحدد في عرض السعر."],["هل يمكن تجربة اللون قبل التنفيذ؟","نعم، يمكن تجربة اللون على جزء من الحائط قبل الاعتماد."],["هل تنفذون ورق الحائط؟","نعم، ضمن أعمال الديكورات حسب الخامة المختارة."]] },
    en:{ h1:"Painting & Décor", nav:"Painting",
      intro:"Modern interior paints, wallpaper and decorative finishes that bring out a space's character.",
      scopeT:"Colours and finishes with a clean final touch",
      body:["A good paint finish depends on surface preparation: treating cracks, filling and sanding before the paint coats.","Colours and paint type are approved before starting, with a test patch on the wall when needed."],
      points:["Modern interior paints","Wallpaper","Special decorative finishes","Surface preparation"],
      faq:[["How many coats does a wall need?","It depends on the wall's condition, paint type and colour, and is set in the quotation."],["Can I test a colour first?","Yes — a colour can be tested on part of the wall before approval."],["Do you install wallpaper?","Yes, as part of décor works depending on the chosen material."]] } },

  supplies: { mb:'granite', seed:28, steps:'marble', related:['marble','kitchen','office'],
    ar:{ h1:"توريدات الرخام وخامات التشطيب", nav:"التوريدات",
      intro:"توريد رخام مصري ومستورد وجرانيت وخامات تشطيب للمشروعات وفق المواصفات المعتمدة.",
      scopeT:"توريد وفق المواصفات",
      body:["نوفر خامات الرخام والجرانيت وخامات التشطيب الداخلي للمشروعات، مع الالتزام بالمواصفات والكميات المعتمدة.","يمكن أن يكون التوريد منفصلاً أو ضمن أعمال التشطيب والتركيب."],
      points:["رخام مصري ومستورد","جرانيت","خامات التشطيبات الداخلية","التوريد حسب الكميات والمواصفات المعتمدة"],
      faq:[["هل يمكن التوريد فقط بدون تركيب؟","نعم، يمكن الاتفاق على التوريد منفصلاً أو مع التركيب."],["هل توردون للمقاولين والمطورين؟","نعم، نستقبل طلبات التوريد للمشروعات وفق المواصفات والكميات."],["كيف أطلب عرض توريد؟","أرسل نوع الخامة والكميات والمواصفات من صفحة «اطلب عرض سعر» أو عبر واتساب."]] },
    en:{ h1:"Marble & Finishing Material Supplies", nav:"Supplies",
      intro:"Supply of Egyptian and imported marble, granite and finishing materials for projects, to approved specifications.",
      scopeT:"Supply to specification",
      body:["We supply marble, granite and interior finishing materials for projects, in line with approved specifications and quantities.","Supply can be standalone or part of finishing and installation works."],
      points:["Egyptian and imported marble","Granite","Interior finishing materials","Supply to approved quantities and specs"],
      faq:[["Can you supply without installation?","Yes — supply can be agreed separately or with installation."],["Do you supply contractors and developers?","Yes, we take supply requests for projects according to specifications and quantities."],["How do I request a supply quote?","Send the material type, quantities and specifications via the “Request a Quote” page or WhatsApp."]] } }
};

/* عناوين وأوصاف صفحات التفاصيل (من docs/seo-keyword-plan.md) */
Object.assign(SEO.ar, {
  stairs:["تركيب رخام سلالم في القاهرة — درج مودرن وكلاسيك | إعمار","رخام سلالم للفلل والعمارات: تركيب النائم والقائم والبسطات بتشطيب نظيف. ابعت مقاسات السلم واستلم عرض سعر."],
  kitchen:["رخام وجرانيت مطابخ في القاهرة — توريد وتركيب | إعمار","أسطح مطابخ رخام وجرانيت بمقاسات دقيقة وفتحات الحوض والبوتاجاز. اختار الخامة واللون قبل التنفيذ. اطلب عرض سعر."],
  cladding:["تكسية حوائط بالرخام وبانوهات فخمة | إعمار للمقاولات","تكسيات رخام للريسبشن والمداخل وحوائط التليفزيون مع مطابقة العروق (Book-match). اطلب معاينة وعرض سعر."],
  apartment:["تشطيب شقق في القاهرة — من الطوب حتى التسليم | إعمار","تشطيب شقق متكامل أو نصف تشطيب: أرضيات، رخام، جبس بورد، دهانات، بجدول زمني واضح وعرض سعر بالبند."],
  villa:["تشطيب فلل ودوبلكس فاخر في القاهرة | إعمار للمقاولات","تشطيب فلل بخامات فاخرة وتخصص في الرخام: سلالم، مداخل، أرضيات. إدارة كاملة للمشروع حتى التسليم."],
  office:["تشطيب مكاتب ومقار إدارية في القاهرة | إعمار","تشطيب مقار إدارية ومكاتب: أسقف معلقة، أرضيات، تكسيات ورخام للاستقبال، بالتزام بالمواصفات المعتمدة."],
  commercial:["تشطيب محلات ومعارض ومطاعم في القاهرة | إعمار","تشطيب محلات ومعارض ومطاعم وكافيهات بخامات تتحمل الاستخدام اليومي وجدول زمني واضح. اطلب عرض سعر."],
  gypsum:["أسقف جبس بورد وكرانيش في القاهرة | إعمار","أسقف جبس بورد معلقة وكرانيش وتجهيز الإضاءة المخفية بتصميم معتمد ومعالجة دقيقة للفواصل. اطلب عرض سعر."],
  flooring:["تركيب بورسلين وسيراميك وباركيه في القاهرة | إعمار","تركيب أرضيات بورسلين وسيراميك وباركيه مع تسوية الطبقات وضبط المناسيب والفواصل. اطلب عرض سعر."],
  painting:["دهانات وديكورات داخلية في القاهرة | إعمار","دهانات داخلية حديثة وورق حائط وتشطيبات ديكورية مع تجهيز الأسطح واعتماد الألوان قبل التنفيذ."],
  supplies:["توريد رخام وجرانيت وخامات تشطيب للمشاريع | إعمار","توريد رخام مصري ومستورد وخامات تشطيب للمقاولين والمطورين وفق المواصفات المعتمدة. اطلب عرض توريد."],
  notfound:["الصفحة غير موجودة | إعمار للمقاولات","الصفحة المطلوبة غير موجودة."]
});
Object.assign(SEO.en, {
  stairs:["Marble Stairs Installation in Cairo | Emaar","Marble staircases for villas and buildings: treads, risers and landings with clean finishing. Send your stair dimensions for a quote."],
  kitchen:["Marble & Granite Kitchen Countertops Cairo | Emaar","Marble and granite countertops cut precisely with sink and hob cut-outs. Choose material and colour before work. Request a quote."],
  cladding:["Marble Wall Cladding & Feature Walls | Emaar","Marble cladding for receptions, entrances and TV walls with book-matched veining. Request a site visit and quote."],
  apartment:["Apartment Finishing in Cairo — Core to Handover | Emaar","Full or semi apartment finishing: flooring, marble, gypsum, painting — clear schedule and itemised quotation."],
  villa:["Luxury Villa & Duplex Finishing in Cairo | Emaar","Villa finishing with premium materials and a marble specialty: stairs, entrances, floors — managed to handover."],
  office:["Office Fit-Out in Cairo | Emaar","Office and HQ fit-out: suspended ceilings, flooring, reception marble and cladding, to approved specifications."],
  commercial:["Shop, Showroom & Restaurant Fit-Out Cairo | Emaar","Fit-out for shops, showrooms, restaurants and cafés with durable materials and a clear schedule."],
  gypsum:["Gypsum Board Ceilings in Cairo | Emaar","Suspended gypsum ceilings, cornices and concealed lighting provisions with precise joint treatment."],
  flooring:["Porcelain, Ceramic & Parquet Flooring Cairo | Emaar","Floor installation with proper levelling, matched levels and even joints. Request a quote."],
  painting:["Interior Painting & Décor in Cairo | Emaar","Modern interior paints, wallpaper and decorative finishes with proper surface preparation."],
  supplies:["Marble and Granite Supplier Egypt | Emaar","Supply of Egyptian and imported marble, granite and finishing materials to approved specifications."],
  notfound:["Page not found | Emaar","The requested page was not found."]
});

/* بيانات الصفحة الحالية (تُستخدم في البناء لإنشاء العناوين والـ Schema) */
function pageMeta(key){
  const pg = PAGES[key] || PAGES.home;
  let title, desc, name;
  if (pg.v === 'project'){
    const pr = PROJECTS.find(x => x.id === pg.id);
    title = `${L(pr.title)} | ${t('titleSuffix')}`; desc = L(pr.desc).slice(0,155); name = L(pr.title);
  } else {
    [title, desc] = SEO[LANG][key] || SEO[LANG][pg.v] || [t('titleHome'), t('metaDesc')];
    name = pg.v === 'detail' ? DETAILS[key][LANG].h1 : t('nav_' + key);
  }
  const crumbs = [[t('nav_home'), 'home']];
  if (pg.parent) crumbs.push([t('nav_' + pg.parent), pg.parent]);
  if (key !== 'home') crumbs.push([name, key]);
  const pr = pg.v === 'project' && PROJECTS.find(x => x.id === pg.id);
  const d = pg.v === 'detail' ? DETAILS[key][LANG] : null;
  return { key, path: pg.p, title, desc, name, crumbs, noindex: key === 'notfound' || !!(pr && pr.sample),
    faq: d ? d.faq : (key === 'why' ? FAQ.map(f => [f[LANG].q, f[LANG].a]) : null), isService: pg.v === 'detail' };
}


/* ===================== Renderers ===================== */
function renderNav(){
  $('#nav').innerHTML = NAV.map(r => `<a href="${href(r)}" data-r="${r}">${t('nav_'+r)}</a>`).join('');
  $('#mnav').innerHTML = NAV.map(r => `<a href="${href(r)}" data-r="${r}"><span>${t('nav_'+r)}</span>${I.arrow}</a>`).join('');
  $('#fLinks1').innerHTML = NAV.filter(r => r !== 'quote').map(r => `<li><a href="${href(r)}">${t('nav_'+r)}</a></li>`).join('');
  $('#fLinks2').innerHTML = Object.keys(DETAILS).map(k => `<li><a href="${href(k)}">${DETAILS[k][LANG].nav}</a></li>`).join('');
}

function svcCard(s, i, full){
  const d = s[LANG];
  return `<article class="svc rv ${'d'+(i%3)}">
    <span class="num">${String(i+1).padStart(2,'0')}</span>
    <div class="ic">${I[s.ic]}</div><h3>${d.t}</h3><p>${d.d}</p>
    ${full ? `<ul>${d.l.map(x => `<li>${x}</li>`).join('')}</ul><a href="${href(SVC_PAGE[s.id])}" class="link">${t('more')}${I.arrow}</a>` : `<a href="${href(SVC_PAGE[s.id])}" class="link">${t('more')}${I.arrow}</a>`}
  </article>`;
}

function projImg(p, i){
  const src = p.images && p.images[i];
  if (src) return `<img src="${esc(src)}" alt="${esc(L(p.title))}" loading="lazy" decoding="async">`;
  const variants = [p.mb, 'carrara', 'crema', 'nero', 'calacatta', 'galala', 'emperador'];
  return `<div class="mb ${p.mb === 'nero' && !i ? 'dark' : ''}" data-mb="${variants[i % variants.length]}" data-seed="${(PROJECTS.indexOf(p)+1)*10 + i}"></div>`;
}
function projCard(p, i){
  return `<a href="${href('project:'+p.id)}" class="pcard rv d${i%3}" data-cat="${p.cat}">
    ${projImg(p, 0)}${p.sample ? `<span class="tag-sample">${t('sample')}</span>` : ''}
    <div class="pc-b"><div class="cat">${L(CATS[p.cat])}</div><h3>${esc(L(p.title))}</h3><span class="more">${t('viewProject')}${I.arrow}</span></div>
  </a>`;
}
function stepsHTML(arr){ return arr.map(s => `<div class="step"><h4>${s[LANG].t}</h4><p>${s[LANG].d}</p></div>`).join(''); }
function whyHTML(arr){ return arr.map((w,i) => `<div class="why rv d${i%3}"><div class="ic">${I[w.ic]}</div><h3>${w[LANG].t}</h3><p>${w[LANG].d}</p></div>`).join(''); }

let FILTER = 'all';
function renderProjects(){
  const cats = ['all', ...Object.keys(CATS).filter(c => PROJECTS.some(p => p.cat === c))];
  $('#filters').innerHTML = cats.map(c => `<button class="chip ${FILTER === c ? 'on' : ''}" data-f="${c}" role="tab" aria-selected="${FILTER === c}">${c === 'all' ? t('filterAll') : L(CATS[c])}</button>`).join('');
  $('#allProjects').innerHTML = PROJECTS.map(projCard).join('');
  applyFilter();
}
function applyFilter(){
  $$('#allProjects .pcard').forEach(el => el.classList.toggle('hide', FILTER !== 'all' && el.dataset.cat !== FILTER));
  $$('#filters .chip').forEach(b => { const on = b.dataset.f === FILTER; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
}

let GAL = { p:null, i:0 };
function renderProject(id){
  const idx = PROJECTS.findIndex(p => p.id === id), p = PROJECTS[idx];
  if (!p){ $('#pdTitle').textContent = t('notFound'); $('#pdWrap').innerHTML = `<a class="btn dark" href="${href('projects')}">${t('nav_projects')}</a>`; return null; }
  GAL.p = p; GAL.i = 0;
  const n = Math.max(p.images.length, 5);
  const val = v => v ? esc(v) : `<span class="ph">${t('tbd')}</span>`;
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length], next = PROJECTS[(idx + 1) % PROJECTS.length];
  $('#pdTitle').textContent = L(p.title); $('#pdCrumb').textContent = L(p.title); $('#pdCat').textContent = L(CATS[p.cat]);
  $('#pdWrap').innerHTML = `
    <div class="pd-top">
      <div>
        <div class="pd-main" id="pdMain" role="button" tabindex="0" aria-label="${t('pd_gallery')}">${projImg(p,0)}</div>
        <div class="thumbs">${Array.from({length:n}, (_,i) => `<button class="thumb ${i?'':'on'}" data-i="${i}" type="button" aria-label="${i+1}">${projImg(p,i)}</button>`).join('')}</div>
      </div>
      <aside class="pd-info">
        <h2>${esc(L(p.title))}</h2>
        <dl class="facts">
          <div><dt>${t('pd_cat')}</dt><dd>${L(CATS[p.cat])}</dd></div>
          <div><dt>${t('pd_loc')}</dt><dd>${val(L(p.location))}</dd></div>
          <div><dt>${t('pd_area')}</dt><dd>${p.area ? esc(p.area) + ' ' + t('m2') : val('')}</dd></div>
          <div><dt>${t('pd_year')}</dt><dd>${val(p.year)}</dd></div>
        </dl>
        <a href="${href('quote')}" class="btn dark" style="width:100%">${t('ctaQuote')}</a>
      </aside>
    </div>
    <div class="pd-body">
      <div><h3>${t('pd_about')}</h3><p style="color:#4a4842;font-size:17px">${esc(L(p.desc))}</p></div>
      <div><h3>${t('pd_scope')}</h3><div class="scope">${p.scope.map(s => `<span>${svcName(s)}</span>`).join('')}</div></div>
    </div>
    <nav class="pd-nav">
      <a href="${href('project:'+prev.id)}"><small>${t('pd_prev')}</small><b>${esc(L(prev.title))}</b></a>
      <a href="${href('project:'+next.id)}" class="nx"><small>${t('pd_next')}</small><b>${esc(L(next.title))}</b></a>
    </nav>`;
  paintMarble($('#pdWrap'));
  $$('#pdWrap .thumb').forEach(b => b.addEventListener('click', () => setMain(+b.dataset.i)));
  const main = $('#pdMain');
  main.addEventListener('click', () => openLB(GAL.i));
  main.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLB(GAL.i); } });
  return p;
}
function galCount(){ return Math.max(GAL.p.images.length, 5); }
function setMain(i){
  GAL.i = i; const main = $('#pdMain'); main.innerHTML = projImg(GAL.p, i); paintMarble(main);
  $$('#pdWrap .thumb').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
}
function openLB(i){ GAL.i = i; drawLB(); $('#lb').classList.add('on'); document.body.style.overflow = 'hidden'; $('#lb .x').focus(); }
function drawLB(){ const st = $('#lbStage'); st.innerHTML = projImg(GAL.p, GAL.i); paintMarble(st); $('#lbCnt').textContent = `${GAL.i+1} / ${galCount()}`; }
function closeLB(){ $('#lb').classList.remove('on'); document.body.style.overflow = ''; }
function stepLB(d){ const n = galCount(); GAL.i = (GAL.i + d + n) % n; drawLB(); setMain(GAL.i); }

function renderContact(){
  const P = SITE.phone, E = SITE.email, W = waNum(), H = L(SITE.hours);
  const card = (href, ic, label, value, ltr) => `<${href ? `a href="${href}"${href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}` : 'div'} class="cc rv"><div class="ic">${I[ic]}</div><small>${label}</small><b ${ltr ? 'dir="ltr"' : ''}>${value}</b></${href ? 'a' : 'div'}>`;
  $('#ccards').innerHTML =
    card(P ? `tel:${digits(P).replace(/[^\d+]/g,'')}` : '', 'phone', t('c_phone'), P ? esc(P) : `<span class="ph">${t('ph_phone')}</span>`, !!P) +
    card(waLink(''), 'chat', t('c_wa'), W ? '+' + W : t('chatWa'), !!W) +
    card(E ? `mailto:${E}` : '', 'mail', t('c_email'), E ? esc(E) : `<span class="ph">${t('ph_email')}</span>`, !!E) +
    card(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.mapQuery)}`, 'pin', t('c_addr'), esc(L(SITE.address)));
  $('#fContact').innerHTML = `
    <li>${I.pin}<span>${esc(L(SITE.address))}</span></li>
    <li>${I.phone}${P ? `<a href="tel:${digits(P).replace(/[^\d+]/g,'')}" dir="ltr">${esc(P)}</a>` : `<span class="ph">${t('ph_phone')}</span>`}</li>
    <li>${I.mail}${E ? `<a href="mailto:${E}">${esc(E)}</a>` : `<span class="ph">${t('ph_email')}</span>`}</li>
    <li>${I.time}${H ? `<span>${esc(H)}</span>` : `<span class="ph">${t('ph_hours')}</span>`}</li>`;
  const names = ['facebook','instagram','linkedin','tiktok','youtube'];
  const filled = names.filter(n => SITE.social[n]);
  const show = filled.length ? filled : ['facebook','instagram','linkedin','tiktok'];
  $('#socials').innerHTML = show.map(n => `<a href="${SITE.social[n] ? esc(SITE.social[n]) : '#'}" ${SITE.social[n] ? 'target="_blank" rel="noopener"' : ''} aria-label="${n}">${I[n]}</a>`).join('');
}
let mapLoaded = false;
function loadMap(){ if (mapLoaded) return; mapLoaded = true; $('#map').innerHTML = `<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="map" src="https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed"></iframe>`; }

function selectOpts(sel, arr){ const v = sel.selectedIndex; sel.innerHTML = `<option value="">${t('choose')}</option>` + arr[LANG].map((x,i) => `<option value="${i}">${x}</option>`).join(''); if (v > 0) sel.selectedIndex = v; }

function renderAll(){
  renderNav();
  $('#introTicks').innerHTML = t('ticks').map(x => `<li>${x}</li>`).join('');
  $('#marbleTicks').innerHTML = t('marbleTicks').map(x => `<li>${x}</li>`).join('');
  $('#homeServices').innerHTML = SERVICES.slice(0,6).map((s,i) => svcCard(s,i,false)).join('');
  $('#allServices').innerHTML = SERVICES.map((s,i) => svcCard(s,i,true)).join('');
  $('#homeSwatches').innerHTML = MATS.slice(0,4).map((m,i) => `<div class="sw"><div class="mb ${m.mb==='nero'?'dark':''}" data-mb="${m.mb}" data-seed="${i+2}"></div><span><small>${m.en.t}</small>${m[LANG].s}</span></div>`).join('');
  $('#homeProjects').innerHTML = PROJECTS.slice(0,3).map(projCard).join('');
  $('#homeSteps').innerHTML = $('#svcSteps').innerHTML = stepsHTML(STEPS);
  $('#marbleSteps').innerHTML = stepsHTML(MSTEPS);
  $('#homeWhy').innerHTML = whyHTML(WHY.slice(0,3));
  $('#allWhy').innerHTML = whyHTML(WHY);
  $('#vmCards').innerHTML = VM.map((v,i) => `<div class="vcard rv d${i}"><h3>${v[LANG].t}</h3><p>${v[LANG].d}</p></div>`).join('');
  const fs = $('#factsStrip'); fs.style.display = SITE.facts.length ? '' : 'none';
  fs.innerHTML = SITE.facts.map(f => `<div><b>${esc(f.value)}</b><span>${esc(f[LANG] || f.ar)}</span></div>`).join('');
  const APP_LINK = [null,'stairs','cladding','kitchen',null,null];
  $('#marbleApps').innerHTML = APPS.map((a,i) => { const k = APP_LINK[i], tag = k ? 'a' : 'div'; return `<${tag} ${k ? `href="${href(k)}"` : ''} class="app rv d${i%3}"><div class="mb ${a.mb==='nero'?'dark':''}" data-mb="${a.mb}" data-seed="${a.s}"></div><div><h3>${a[LANG].t}</h3><p>${a[LANG].d}${k ? ' ←' : ''}</p></div></${tag}>`; }).join('');
  $('#byType').innerHTML = ['apartment','villa','office','commercial'].map((k,i) => `<a href="${href(k)}" class="app rv d${i%3}"><div class="mb ${DETAILS[k].mb==='nero'?'dark':''}" data-mb="${DETAILS[k].mb}" data-seed="${DETAILS[k].seed}"></div><div><h3>${DETAILS[k][LANG].nav}</h3><p>${t('more')}</p></div></a>`).join('');
  $('#marbleMats').innerHTML = MATS.map((m,i) => `<div class="msw rv d${i%3}"><div class="mb ${m.mb==='nero'?'dark':''}" data-mb="${m.mb}" data-seed="${i+20}"></div><div><b>${m[LANG].t}</b><small>${m[LANG].s}</small></div></div>`).join('');
  $('#marbleFins').innerHTML = FINS.map((f,i) => `<div class="fin rv d${i%2}"><div class="sw2"><div class="mb" data-mb="${f.mb}" data-seed="${i+40}"></div></div><div><h3>${f[LANG].t}</h3><p>${f[LANG].d}</p></div></div>`).join('');
  $('#faq').innerHTML = FAQ.map((f,i) => `<details ${i?'':'open'}><summary>${f[LANG].q}<i></i></summary><p>${f[LANG].a}</p></details>`).join('');
  $('#qAsideSteps').innerHTML = t('qSteps').map(x => `<li>${x}</li>`).join('');
  // quote form options
  selectOpts($('#q_type'), PTYPES); selectOpts($('#q_state'), PSTATE); selectOpts($('#q_time'), PTIME);
  const checked = $$('#q_services input:checked').map(x => x.value);
  $('#q_services').innerHTML = SERVICES.map(s => `<label class="ck"><input type="checkbox" name="services" value="${s.id}" ${checked.includes(s.id)?'checked':''}>${s[LANG].t}</label>`).join('');
  renderProjects();
  renderContact();
  if (PAGES[PAGE] && PAGES[PAGE].v === 'detail') renderDetail(PAGE);
  // CTA bands
  $$('.cta-slot').forEach(slot => { slot.innerHTML = ''; slot.appendChild($('#ctaTpl').content.cloneNode(true)); });
  $$('[data-ic="wa"]').forEach(s => s.innerHTML = I.wa);
  $$('a[data-k]').forEach(a => a.href = href(a.dataset.k));
  $$('.js-wa, #waFloat, #asideWa').forEach(a => a.href = waLink(LANG === 'ar' ? 'مرحباً، أود الاستفسار عن خدمات إعمار.' : 'Hello, I would like to enquire about Emaar\'s services.'));
  $('#qEmail').style.display = $('#cEmail').style.display = SITE.email ? '' : 'none';
}

function renderDetail(key){
  const D = DETAILS[key], d = D[LANG], pg = PAGES[key];
  $('#dtCrumb').innerHTML = `<a href="${href('home')}">${t('nav_home')}</a><span>/</span><a href="${href(pg.parent)}">${t('nav_'+pg.parent)}</a><span>/</span><span>${d.nav}</span>`;
  $('#dtH1').textContent = d.h1; $('#dtIntro').textContent = d.intro;
  $('#dtScopeK').textContent = t('scopeK'); $('#dtScopeT').textContent = d.scopeT;
  $('#dtBody').innerHTML = d.body.map(x => `<p>${x}</p>`).join('');
  $('#dtPoints').innerHTML = d.points.map(x => `<li>${x}</li>`).join('');
  const img = $('#dtImg'); img.dataset.mb = D.mb; img.dataset.seed = D.seed; img.className = 'mb' + (D.mb === 'nero' ? ' dark' : ''); delete img.dataset.painted;
  $('#dtStepsT').textContent = D.steps === 'marble' ? t('mStepsT') : t('processT');
  $('#dtSteps').innerHTML = stepsHTML(D.steps === 'marble' ? MSTEPS : STEPS);
  $('#dtFaqT').textContent = t('faqT');
  $('#dtFaq').innerHTML = d.faq.map((f,i) => `<details ${i?'':'open'}><summary>${f[0]}<i></i></summary><p>${f[1]}</p></details>`).join('');
  $('#dtRelated').innerHTML = D.related.map((k,i) => {
    const isD = !!DETAILS[k]; const name = isD ? DETAILS[k][LANG].nav : t('nav_'+k); const intro = isD ? DETAILS[k][LANG].intro : t(k === 'marble' ? 'marbleHeroP' : 'servicesS');
    return `<a href="${href(k)}" class="svc rv d${i%3}"><div class="ic">${I[isD && PAGES[k].parent === 'marble' || k === 'marble' ? 'marble' : 'key']}</div><h3>${name}</h3><p>${intro}</p><span class="link">${t('more')}${I.arrow}</span></a>`;
  }).join('');
}

function applyLang(){
  const h = document.documentElement;
  h.lang = LANG; h.dir = LANG === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { const v = t(el.dataset.i18n); if (typeof v === 'string') el.textContent = v; });
  $$('[data-i18n-html]').forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  renderAll();
  $$('.cta-slot [data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  $$('.cta-slot a[data-k]').forEach(a => a.href = href(a.dataset.k));
  showPage(); paintMarble(); observe();
}

/* ===================== Page ===================== */
function showPage(){
  const pg = PAGES[PAGE] || PAGES.notfound;
  $$('.view').forEach(s => s.classList.toggle('on', s.dataset.view === pg.v));
  $$('#nav a, #mnav a').forEach(a => a.classList.toggle('on', a.dataset.r === (pg.parent || PAGE)));
  if (pg.v === 'project') renderProject(pg.id);
  if (pg.v === 'contact') loadMap();
  const lb = $('#langBtn'); lb.setAttribute('href', href(PAGE, LANG === 'ar' ? 'en' : 'ar')); lb.setAttribute('hreflang', LANG === 'ar' ? 'en' : 'ar');
  onScroll();
}
/* روابط قديمة بصيغة #/ تتحول للصفحات الجديدة */
(function legacyHash(){
  const h = location.hash; if (!/^#\/./.test(h)) return;
  const [r, id] = h.slice(2).split('/');
  const key = r === 'project' && id ? 'project:' + id : r;
  if (PAGES[key]) location.replace(href(key));
})();

/* ===================== Interactions ===================== */
let io;
function observe(){
  if (!('IntersectionObserver' in window)) { $$('.rv').forEach(e => e.classList.add('in')); return; }
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin:'0px 0px -8% 0px', threshold:.08 });
  $$('.view.on .rv:not(.in)').forEach(e => io.observe(e));
  paintMarble();
}
function onScroll(){
  const y = window.scrollY;
  $('#hdr').classList.toggle('solid', y > 40);
  $('#toTop').classList.toggle('on', y > 700);
}
function openDrawer(){ $('#drawer').classList.add('on'); $('#drawer').setAttribute('aria-hidden','false'); $('#burger').setAttribute('aria-expanded','true'); document.body.style.overflow='hidden'; }
function closeDrawer(){ const d = $('#drawer'); if (!d.classList.contains('on')) return; d.classList.remove('on'); d.setAttribute('aria-hidden','true'); $('#burger').setAttribute('aria-expanded','false'); document.body.style.overflow=''; }
function toggleLang(){ location.href = href(PAGE, LANG === 'ar' ? 'en' : 'ar'); }

/* ===================== Forms ===================== */
const reEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const rePhone = /^\+?[\d\s()-]{8,20}$/;
function setErr(input, bad){ const f = input.closest('.fld'); f.classList.toggle('err', bad); input.setAttribute('aria-invalid', bad); return !bad; }
function validate(form){
  let ok = true;
  const name = form.elements.name, phone = form.elements.phone, email = form.elements.email;
  ok = setErr(name, name.value.trim().length < 2) && ok;
  ok = setErr(phone, !rePhone.test(digits(phone.value.trim()))) && ok;
  ok = setErr(email, !!email.value.trim() && !reEmail.test(email.value.trim())) && ok;
  if (form.id === 'quoteForm'){
    const type = form.elements.type; ok = setErr(type, !type.value) && ok;
    const svc = $('#q_services'); const none = !$$('input:checked', svc).length;
    svc.closest('.fld').classList.toggle('err', none); ok = !none && ok;
  } else {
    const m = form.elements.message; ok = setErr(m, m.value.trim().length < 3) && ok;
  }
  if (!ok){ const first = $('.fld.err input, .fld.err select, .fld.err textarea', form); first && first.focus(); }
  return ok;
}
function collect(form){
  const E = form.elements, rows = [];
  const add = (k, v) => { if (v && String(v).trim()) rows.push([t(k), String(v).trim()]); };
  add('f_name', E.name.value); add('f_phone', digits(E.phone.value)); add('f_email', E.email.value);
  if (form.id === 'quoteForm'){
    add('f_loc', E.location.value);
    add('f_type', E.type.value !== '' ? PTYPES[LANG][E.type.value] : '');
    add('f_state', E.state.value !== '' ? PSTATE[LANG][E.state.value] : '');
    add('f_area', E.area.value ? digits(E.area.value) + ' ' + t('m2') : '');
    add('f_time', E.time.value !== '' ? PTIME[LANG][E.time.value] : '');
    add('f_services', $$('#q_services input:checked').map(x => svcName(x.value)).join('، '));
    add('f_details', E.details.value);
  } else add('f_message', E.message.value);
  const head = form.id === 'quoteForm' ? t('msgQuote') : t('msgContact');
  return { head, rows, text: `*${head}*\n\n` + rows.map(([k,v]) => `• ${k}: ${v}`).join('\n') };
}
function done(form){ form.style.display = 'none'; $(form.id === 'quoteForm' ? '#quoteOk' : '#contactOk').classList.add('on'); window.scrollTo({ top: form.closest('.sec').offsetTop - 80, behavior:'smooth' }); }
async function submitForm(form, via){
  if (!validate(form)) return;
  const data = collect(form);
  if (via === 'mail'){
    location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(data.head)}&body=${encodeURIComponent(data.text.replace(/\*/g,''))}`;
    return done(form);
  }
  if (SITE.formEndpoint){
    const btn = $('button[type="submit"]', form), old = btn.innerHTML; btn.disabled = true; btn.textContent = t('sending');
    try {
      const r = await fetch(SITE.formEndpoint, { method:'POST', headers:{'Content-Type':'application/json','Accept':'application/json'}, body: JSON.stringify({ subject:data.head, lang:LANG, ...Object.fromEntries(data.rows) }) });
      if (!r.ok) throw 0; btn.disabled = false; btn.innerHTML = old; return done(form);
    } catch(e){ btn.disabled = false; btn.innerHTML = old; }
  }
  window.open(waLink(data.text), '_blank', 'noopener');
  done(form);
}

/* ===================== App install (PWA) ===================== */
let deferredPrompt = null;
const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function dismissed(){ try { return localStorage.getItem('emaar_inst_x') === '1'; } catch(e){ return false; } }
function showInstall(){
  if (isStandalone() || dismissed()) return;
  const ios = isIOS() && !deferredPrompt;
  $('#instMsg').textContent = t(ios ? 'instIos' : 'instAnd');
  $('#instBtn').style.display = ios ? 'none' : '';
  $('#inst').classList.add('on');
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; setTimeout(showInstall, 4000); });
window.addEventListener('appinstalled', () => { $('#inst').classList.remove('on'); deferredPrompt = null; });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register(SITE.root + 'sw.js', { scope: SITE.root }).catch(() => {}));
}

/* ===================== Init ===================== */
document.addEventListener('DOMContentLoaded', () => {
  $('#yr').textContent = new Date().getFullYear();
  $('#langBtn2').addEventListener('click', toggleLang);
  $('#burger').addEventListener('click', openDrawer);
  $('#drawerX').addEventListener('click', closeDrawer);
  $('#toTop').addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));
  window.addEventListener('scroll', onScroll, { passive:true });
  $('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b){ FILTER = b.dataset.f; applyFilter(); } });
  // lightbox
  const lb = $('#lb'); const rtl = () => document.documentElement.dir === 'rtl';
  $('#lb .x').addEventListener('click', closeLB);
  $('#lb .pv').addEventListener('click', () => stepLB(-1));
  $('#lb .nx').addEventListener('click', () => stepLB(1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape'){ closeLB(); closeDrawer(); }
    if (!lb.classList.contains('on')) return;
    if (e.key === 'ArrowRight') stepLB(rtl() ? -1 : 1);
    if (e.key === 'ArrowLeft')  stepLB(rtl() ? 1 : -1);
  });
  // forms
  ['quoteForm','contactForm'].forEach(id => {
    const f = $('#' + id);
    f.addEventListener('submit', e => { e.preventDefault(); submitForm(f, 'wa'); });
    f.addEventListener('input', e => { const fld = e.target.closest('.fld'); fld && fld.classList.remove('err'); });
    f.addEventListener('change', e => { const fld = e.target.closest('.fld'); fld && fld.classList.remove('err'); });
  });
  $('#qEmail').addEventListener('click', () => submitForm($('#quoteForm'), 'mail'));
  $('#cEmail').addEventListener('click', () => submitForm($('#contactForm'), 'mail'));
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-reset]'); if (!b) return;
    const f = $('#' + b.dataset.reset); f.reset(); f.style.display = ''; b.closest('.f-ok').classList.remove('on');
  });
  $('#instX').addEventListener('click', () => { $('#inst').classList.remove('on'); try { localStorage.setItem('emaar_inst_x','1'); } catch(e){} });
  $('#instBtn').addEventListener('click', async () => { if (!deferredPrompt) return; deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; $('#inst').classList.remove('on'); });
  if (isIOS() && !isStandalone()) setTimeout(showInstall, 5000);
  applyLang();
});
