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
