"use strict";

const BOOKS = [
  { id:"book-01", title:"اجتذاب العملاء", author:"Gabriel Weinberg & Justin Mares", price:7, image:"images/book-01.jpg", description:"دليل علمي يساعد الشركات على اكتشاف أفضل قنوات التسويق للوصول إلى العملاء وجذبهم، وبناء قاعدة عملاء وتحقيق نمو مستمر للأعمال." },
  { id:"book-02", title:"التسويق 5.0: التكنولوجيا من أجل الإنسانية", author:"Philip Kotler, Hermawan Kartajaya & Iwan Setiawan", price:8, image:"images/book-02.jpg", description:"يتناول الكتاب كيفية توظيف التكنولوجيا الحديثة في تطوير التسويق، من خلال استخدام الذكاء الاصطناعي وتحليل البيانات والتسويق التنبؤي والتسويق الشخصي، ويوضح كيف يمكن للشركات دمج التقنيات الرقمية مع التفاعل الإنساني لتحسين تجربة العملاء ومواكبة التغيرات في سلوك المستهلكين." },
  { id:"book-03", title:"البقرة الأرجوانية", author:"Seth Godin", price:7, image:"images/book-03.jpg", description:"يتناول الكتاب أهمية التميز والابتكار في عالم التسويق، ويوضح كيف يمكن للشركات إنشاء منتجات وخدمات مختلفة واستثنائية تجذب انتباه العملاء، وتتميز عن المنافسين، وتجعل الناس يتحدثون عنها وينشرون تجاربهم مع الآخرين، بدلًا من الاعتماد على أساليب الإعلان التقليدية." },
  { id:"book-04", title:"كيف تبيع أي شيء لأي إنسان", author:"Joe Girard", price:6, image:"images/book-04.jpg", description:"يستعرض الكتاب أهم مهارات البيع والتفاوض والتعامل مع العملاء، ويوضح كيفية فهم احتياجات المشترين، وبناء الثقة معهم، والتواصل الفعّال لإقناعهم بالشراء. كما يقدم أساليب عملية تساعد على تجاوز اعتراضات العملاء، وإتمام الصفقات، وبناء علاقات طويلة الأمد معهم." },
  { id:"book-05", title:"كوتلر يتحدث عن التسويق", author:"Philip Kotler", price:8, image:"images/book-05.jpg", description:"يتناول الكتاب كيفية إنشاء الأسواق وتطويرها والسيطرة عليها، ويشرح المبادئ والاستراتيجيات التسويقية التي تساعد الشركات على فهم الأسواق واحتياجات المستهلكين، وتحديد الفرص التسويقية، وبناء ميزة تنافسية، وتحقيق النجاح في بيئة الأعمال المتغيرة." },
  { id:"book-06", title:"التسويق 4.0: الانتقال من التسويق التقليدي إلى التسويق الرقمي", author:"Philip Kotler, Hermawan Kartajaya & Iwan Setiawan", price:5, image:"images/book-06.jpg", description:"يشرح الكتاب التحول من أساليب التسويق التقليدية إلى التسويق الرقمي، ويوضح كيف غيّرت التكنولوجيا ووسائل التواصل الاجتماعي سلوك المستهلكين، وكيف يمكن للشركات دمج التسويق التقليدي والرقمي لبناء علاقات أقوى مع العملاء، وتحسين تجربة الشراء، وتعزيز ولاء المستهلكين." },
  { id:"book-07", title:"التسويق داخل الصندوق", author:"Tamer Salah", price:4, image:"images/book-07.jpg", description:"يأخذ الكتاب القارئ في رحلة لفهم أساسيات التسويق والتسويق الإلكتروني، والانتقال منها إلى الأفكار والاستراتيجيات التسويقية الإبداعية، من خلال استعراض قصص واقعية وممتعة من عالم التسويق، تحمل دروسًا مستفادة من تجارب النجاح والفشل." },
  { id:"book-08", title:"استراتيجية المحيط الأزرق", author:"W. Chan Kim & Renée Mauborgne", price:6, image:"images/book-08.jpg", description:"يقدم الكتاب منهجية لإنشاء أسواق جديدة بدلًا من الدخول في منافسة مباشرة مع الشركات الأخرى، ويوضح كيفية اكتشاف الفرص السوقية غير المستغلة، وابتكار قيمة جديدة للعملاء، وفتح مجالات للنمو والربحية من خلال جعل المنافسة أقل أهمية." },
  { id:"book-09", title:"اقفز", author:"Steve Harvey", price:7, image:"images/book-09.jpg", description:"يستعرض ستيف هارفي في هذا الكتاب أهمية الإيمان بالله والثقة بالنفس واتخاذ خطوات جريئة نحو تحقيق الأحلام. ومن خلال تجاربه الشخصية، يوضح كيف يمكن التغلب على الخوف والشك، واكتشاف المواهب والقدرات، وتحويل التحديات والإخفاقات إلى فرص للنمو والنجاح، لبناء حياة مليئة بالإنجاز والوفرة." },
  { id:"book-10", title:"هذا هو التسويق", author:"Seth Godin", price:5, image:"images/book-10.jpg", description:"يقدم الكتاب رؤية مختلفة للتسويق، تقوم على فهم احتياجات الجمهور والتواصل معه بصدق وتعاطف، بدلًا من الاعتماد على الإعلانات التقليدية ومحاولة جذب انتباه الجميع. ويوضح كيفية تحديد الجمهور المناسب، وبناء الثقة والعلاقات طويلة الأمد مع العملاء، وتقديم منتجات وخدمات تلبي احتياجاتهم وتُحدث تغييرًا حقيقيًا في حياتهم." },
  { id:"book-11", title:"النموذج الرباعي للتدفقات النقدية", author:"Robert T. Kiyosaki", price:4, image:"images/book-11.jpg", description:"يشرح الكتاب الطرق الأربع المختلفة التي يمكن للأفراد من خلالها تحقيق الدخل، وهي الموظف، والعمل الحر، وامتلاك الأعمال التجارية، والاستثمار. ويوضح الاختلافات بين هذه الفئات من حيث طريقة كسب المال، والعقلية والمهارات المطلوبة لكل منها، وكيفية الانتقال من العمل مقابل المال إلى بناء مصادر دخل تجعل المال يعمل لصالح الفرد، بهدف تحقيق الحرية المالي." },
  { id:"book-12", title:"الفرصة الثانية", author:"Robert T. Kiyosaki", price:3, image:"images/book-12.jpg", description:"يتناول الكتاب أهمية التعلم من الأخطاء والتجارب السابقة، ويوضح كيف يمكن تحويل الإخفاقات المالية إلى فرص جديدة لبناء الثروة وتحقيق الاستقلال المالي. كما يناقش دور التفكير المالي والاستثمار واتخاذ القرارات الواعية في تحسين الأوضاع المالية وصناعة مستقبل أفضل." },
  { id:"book-13", title:"لماذا يزداد الأثرياء ثراءً؟", author:"Robert T. Kiyosaki", price:6, image:"images/book-13.jpg", description:"يناقش الكتاب دور الثقافة والتعليم المالي في بناء الثروة، ويوضح الأسباب التي تجعل الفجوة المالية بين الأثرياء وبقية المجتمع تتسع. ويتناول كيفية استخدام الأثرياء للديون والضرائب والاستثمارات لصالحهم، وأهمية فهم الأصول والالتزامات، ولماذا لا يكفي التعليم التقليدي وحده لاكتساب المعرفة المالية اللازمة لتحقيق الاستقلال المالي." },
  { id:"book-14", title:"الأعمال في القرن الحادي والعشرين", author:"Robert T. Kiyosaki", price:4, image:"images/book-14.jpg", description:"يناقش الكتاب التسويق الشبكي باعتباره نموذجًا تجاريًا يوفر فرصًا لبناء الأعمال وتحقيق الدخل، ويوضح كيف يمكن للأفراد تطوير مهارات البيع والتواصل والقيادة، وبناء شبكة علاقات قوية، والاستفادة من هذا النموذج في إنشاء مصادر دخل متعددة وبناء مستقبل مالي أكثر استقرارًا." },
  { id:"book-15", title:"التسويق الابتكاري بالتمحور", author:"Ryan Holiday", price:5, image:"images/book-15.jpg", description:"يتناول الكتاب أساليب التسويق غير التقليدية التي تعتمد على الابتكار والإبداع في الوصول إلى الجمهور، ويوضح كيفية بناء الاهتمام بالمنتجات والأفكار من خلال استراتيجيات تسويقية مؤثرة، والاستفادة من وسائل الإعلام والعلاقات العامة والتسويق بالمحتوى، بهدف جذب الانتباه وتعزيز انتشار العلامات التجارية." },
  { id:"book-16", title:"إدارة المبيعات", author:"Brian Tracy", price:4, image:"images/book-16.jpg", description:"يتناول الكتاب دور مدير المبيعات في بناء فريق مبيعات ناجح وقيادته وتحفيزه لتحقيق أفضل النتائج. ويوضح كيفية اختيار وتوظيف مندوبي المبيعات، وتحديد الأهداف ووضع الخطط، وتطوير مهارات الفريق من خلال التدريب والتوجيه المستمر، وقياس الأداء وتحسينه، واستخدام أساليب القيادة والتحفيز لزيادة فعالية المبيعات وتحقيق أهداف الشركة." },
  { id:"book-17", title:"سيكولوجية البيع", author:"Brian Tracy", price:4, image:"images/book-17.jpg", description:"يشرح الكتاب المبادئ النفسية التي تؤثر في قرارات الشراء، وكيفية فهم دوافع العملاء واحتياجاتهم، وبناء الثقة معهم، واستخدام أساليب التواصل والإقناع الفعّال. كما يقدم استراتيجيات عملية لتجاوز اعتراضات العملاء، وزيادة فرص إتمام الصفقات، وتحقيق نتائج أفضل في المبيعات." },
  { id:"book-18", title:"دروس دراكر في التسويق", author:"William A. Cohen", price:7, image:"images/book-18.jpg", description:"يستعرض الكتاب أفكار بيتر دراكر حول التسويق والابتكار، ويوضح أهمية التركيز على العملاء وفهم احتياجاتهم باعتبارهما أساس نجاح الأعمال. كما يقدم استراتيجيات ونصائح عملية حول تطوير المنتجات والخدمات، واغتنام الفرص التسويقية، وتحقيق الأهداف التسويقية في بيئة الأعمال المتغيرة." },
  { id:"book-19", title:"التأثير: علم نفس الإقناع", author:"Robert B. Cialdini", price:6, image:"images/book-19.jpg", description:"يستعرض الكتاب المبادئ النفسية التي تؤثر في قرارات الأفراد وتجعلهم يستجيبون لطلبات الآخرين، ويشرح ستة مبادئ أساسية للإقناع، تشمل المعاملة بالمثل، والالتزام، والدليل الاجتماعي، والإعجاب، والسلطة، والندرة. كما يوضح كيفية استخدام هذه المبادئ في التسويق والبيع والحياة اليومية، وكيفية التعرف على أساليب التأثير ومقاومتها." },
  { id:"book-20", title:"الأب الغني والأب الفقير", author:"Robert T. Kiyosaki", price:5, image:"images/book-20.jpg", description:"يروي الكتاب قصة أبَين يمتلكان طريقتين مختلفتين في التفكير والتعامل مع المال؛ أحدهما يعتمد على التعليم التقليدي والوظيفة، والآخر يؤمن بالاستثمار وبناء الأصول. ومن خلال المقارنة بينهما، يوضح الكتاب أهمية الثقافة المالية، والفرق بين الأصول والالتزامات، وكيفية جعل المال يعمل لصالحك بدلًا من العمل من أجل المال، لبناء الثروة وتحقيق الاستقلال المالي." },
  { id:"book-21", title:"كل المسوقين يسردون قصصًا", author:"Seth Godin", price:6, image:"images/book-21.jpg", description:"يوضح الكتاب كيف يعتمد التسويق الناجح على سرد القصص التي تلامس معتقدات الجمهور وتنسجم مع رؤيتهم للعالم، بدلًا من التركيز فقط على خصائص المنتجات ومزاياها. ويشرح كيف تؤثر القصص في تصورات المستهلكين وقراراتهم الشرائية، وكيف يمكن للعلامات التجارية بناء قصص أصيلة ومقنعة تجعل العملاء يؤمنون بها ويتشاركونها مع الآخرين." },
  { id:"book-22", title:"خطة تسويق في صفحة واحدة", author:"Allan Dib", price:3, image:"images/book-22.jpg", description:"يقدم الكتاب منهجية عملية ومبسطة لإنشاء خطة تسويقية متكاملة في صفحة واحدة، مقسمة إلى تسعة أقسام تساعد على تحديد الجمهور المستهدف، وصياغة الرسائل التسويقية، واختيار قنوات الوصول إلى العملاء، وتحويل المهتمين إلى مشترين، وبناء علاقات طويلة الأمد معهم. كما يوضح كيفية جذب عملاء جدد، وزيادة المبيعات، وتحقيق نمو مستمر للأعمال." },
  { id:"book-23", title:"55 فكرة تسويقية", author:"Mohammed HutHut", price:3, image:"images/book-23.jpg", description:"يجمع الكتاب 55 فكرة تسويقية ملهمة مستمدة من تجارب وممارسات واقعية في عالم الأعمال، ويستعرض قصصًا لشركات نجحت في دخول أسواق جديدة، وتسعير منتجاتها، والترويج لها بطرق مبتكرة، وإقناع العملاء بقيمتها. كما يقدم أمثلة عملية قابلة للتطبيق تساعد على تطوير التفكير التسويقي واكتشاف أساليب جديدة لجذب العملاء وزيادة المبيعات." },
  { id:"book-24", title:"استراتيجية التعلّق", author:"Nir Eyal", price:4, image:"images/book-24.jpg", description:"يشرح الكتاب كيفية تصميم منتجات وخدمات تُكوّن عادات لدى المستخدمين وتجعلهم يعودون لاستخدامها بشكل متكرر، من خلال نموذج التعلّق المكوّن من أربع مراحل: المحفّز، والفعل، والمكافأة المتغيرة، والاستثمار. ويقدم أمثلة عملية من شركات وتطبيقات ناجحة، موضحًا كيف يمكن فهم سلوك المستهلكين وبناء منتجات تزيد تفاعلهم وولاءهم." },
  { id:"book-25", title:"ماجستير إدارة الأعمال في يوم واحد", author:"Steven Stralser", price:4, image:"images/book-25.jpg", description:"يقدم الكتاب مدخلًا مبسطًا إلى أهم مفاهيم إدارة الأعمال، ويستعرض موضوعات أساسية مثل التسويق، والإدارة، والتمويل، والمحاسبة، والاستراتيجية، والقيادة، واتخاذ القرارات. ويهدف إلى تزويد القارئ بفهم عملي للمبادئ والمهارات المستخدمة في عالم الأعمال، من خلال شرح مختصر ومباشر لأبرز موضوعات ماجستير إدارة الأعمال." },
  { id:"book-26", title:"من حقك أن تصبح ثريًا", author:"Napoleon Hill", price:3, image:"images/book-26.jpg", description:"يستعرض الكتاب المبادئ والأفكار التي تساعد الإنسان على بناء الثروة وتحقيق النجاح المالي، مع التركيز على قوة التفكير الإيجابي، وتحديد الأهداف، والإيمان بالقدرات الشخصية، والتخطيط والعمل المستمر. ويقدم مجموعة من المفاهيم التي توضح كيف يمكن تطوير العقلية المالية وتحويل الطموحات إلى خطوات عملية نحو الاستقلال والنجاح المالي." },
  { id:"book-27", title:"الأخطاء", author:"Salah Abo Elmagd", price:5, image:"images/book-27.jpg", description:"يتناول الكتاب مفهوم الأخطاء ودورها في التعلم والتطور، ويوضح كيف يمكن تحويل التجارب غير الناجحة إلى فرص لاكتساب الخبرة وتحسين الأداء. ويساعد القارئ على فهم أسباب الوقوع في الأخطاء، والتعامل معها بوعي، والاستفادة منها لاتخاذ قرارات أفضل وتحقيق نتائج أكثر نجاحًا في الحياة والعمل." }
];

const PRODUCTS = [
  { id:"hoodie-1", name:"هودي الإبداع موجود", description:"هودي أسود بطبعة على الظهر: «الإبداع موجود، المصاري مش موجودة».", image:"images/hoodie-1.png", price:30, sizes:["S","M","L","XL"] },
  { id:"hoodie-2", name:"هودي وين الميزانية", description:"هودي أسود بطبعة على الظهر: «وين الميزانية يا جماعة؟».", image:"images/hoodie-2.png", price:30, sizes:["S","M","L","XL"] },
  { id:"hoodie-3", name:"هودي Can We Make It Viral", description:"هودي أسود بطبعة على الظهر: «Can we make it viral? Budget: 0 JD».", image:"images/hoodie-3.png", price:30, sizes:["S","M","L","XL"] },
  { id:"hoodie-4", name:"هودي بدنا نتائج", description:"هودي أسود بطبعة على الظهر: «بدنا نتائج بدون ميزانية».", image:"images/hoodie-4.png", price:30, sizes:["S","M","L","XL"] },
  { id:"hoodie-5", name:"هودي All Marketing", description:"هودي أسود بطبعة على الظهر: «All Marketing, All the time».", image:"images/hoodie-5.png", price:30, sizes:["S","M","L","XL"] },
  { id:"hoodie-6", name:"هودي أنا مش ساحر", description:"هودي أسود بطبعة على الظهر: «أنا مش ساحر، أنا مسوق».", image:"images/hoodie-6.png", price:30, sizes:["S","M","L","XL"] },
  { id:"cup-01", name:"كوب Marketer’s Store", description:"كوب متوفر بالألوان الأصفر والأبيض والكحلي.", price:6, sizes:[], colors:[
    { value:"yellow", label:"أصفر", image:"images/cup-yellow.png" },
    { value:"white", label:"أبيض", image:"images/cup-white.png" },
    { value:"navy", label:"كحلي", image:"images/cup-navy.png" }
  ] }
];

const BOOK_ORDER = [2,5,6,7,18,22,23,1,3,8,10,15,21,4,16,17,19,24,11,12,13,14,20,26,9,25,27];
const CART_KEY = "marketers-store-cart-v1";
const money = (value) => `JOD ${Number(value).toFixed(2)}`;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[char]));

function getProductOption(product, value) {
  return product?.colors?.find((color) => color.value === value) || null;
}

function getProductImage(product, option = "") {
  return getProductOption(product, option)?.image || product?.image || "";
}

function getProductImageTitle(product, option = "") {
  const color = getProductOption(product, option);
  return color ? `${product.name} - ${color.label}` : product.name;
}

function formatProductOption(product, option) {
  if (!product || !option) return "";
  const color = getProductOption(product, option);
  if (color) return `اللون: ${color.label}`;
  return product.sizes?.includes(option) ? `المقاس: ${option}` : "";
}

function cardImage(image, title, className = "") {
  const safeTitle = escapeHtml(title);
  return `<div class="card-image ${className}"><img src="${escapeHtml(image)}" alt="${safeTitle}" loading="lazy"><span class="image-placeholder" aria-hidden="true">${safeTitle}</span></div>`;
}

function renderBookCard(book) {
  return `<article class="store-card book-card" data-search="${escapeHtml(`${book.title} ${book.author}`)}">
    ${cardImage(book.image, `غلاف كتاب ${book.title}`, "book-cover")}
    <div class="card-content"><h3>${escapeHtml(book.title)}</h3><p class="book-description">${escapeHtml(book.description)}</p><p class="book-author" dir="ltr">${escapeHtml(book.author)}</p>
      <div class="card-bottom"><strong class="price">${money(book.price)}</strong><button class="add-to-cart" type="button" aria-label="أضف إلى السلة" data-add-book="${book.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg></button></div>
    </div>
  </article>`;
}

function renderProductCard(product) {
  const colors = product.colors || [];
  const options = product.sizes.length
    ? product.sizes.map((size) => `<button class="option-button size-button" type="button" data-product-option data-option="${size}" aria-pressed="false">${size}</button>`).join("")
    : colors.map((color, index) => `<button class="option-button color-button${index === 0 ? " is-selected" : ""}" type="button" data-product-option data-option="${color.value}" data-color="${color.value}" data-image="${escapeHtml(color.image)}" aria-label="${escapeHtml(color.label)}" aria-pressed="${index === 0}"><span class="color-swatch" aria-hidden="true"></span><span>${escapeHtml(color.label)}</span></button>`).join("");
  const selectedColor = colors[0];
  const image = selectedColor?.image || product.image;
  const imageTitle = getProductImageTitle(product, selectedColor?.value);
  const searchText = `${product.name} ${product.description} ${colors.map((color) => color.label).join(" ")}`;
  return `<article class="store-card product-card" data-search="${escapeHtml(searchText)}">
    ${cardImage(image, imageTitle, `product-image${selectedColor ? ` product-image-${selectedColor.value}` : ""}`)}
    <div class="card-content"><h3>${escapeHtml(product.name)}</h3><p class="product-description">${escapeHtml(product.description)}</p><div class="size-options product-options${colors.length ? " color-options" : ""}" role="group" aria-label="${colors.length ? "اختيار اللون" : "اختيار المقاس"}">${options}</div>
      <div class="card-bottom"><strong class="price">${money(product.price)}</strong><button class="add-to-cart" type="button" aria-label="أضف إلى السلة" data-add-product="${product.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg></button></div>
    </div>
  </article>`;
}

function readCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => {
      if (!item || typeof item.id !== "string" || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 50 || !["book","product"].includes(item.type)) return false;
      const product = (item.type === "book" ? BOOKS : PRODUCTS).find((entry) => entry.id === item.id);
      if (!product) return false;
      if (item.type === "book") return !item.option;
      return product.sizes.length ? product.sizes.includes(item.option) : Boolean(getProductOption(product, item.option));
    });
  } catch (error) {
    console.error("Could not read the saved cart.", error);
    return [];
  }
}

let cart = readCart();
let toastTimer;

function writeCart() {
  let saved = false;
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    saved = true;
  } catch (error) {
    console.error("Could not save the cart.", error);
    showToast("تعذر حفظ السلة على هذا الجهاز");
  }
  renderCart();
  return saved;
}

function clearPendingOrderId() {
  try {
    localStorage.removeItem("marketers-store-pending-order-id");
  } catch (error) {
    console.error("Could not clear the completed order request ID.", error);
  }
}

function getItem(item) {
  const list = item.type === "book" ? BOOKS : PRODUCTS;
  return list.find((entry) => entry.id === item.id);
}

function cartKey(item) {
  return `${item.type}:${item.id}:${item.option || ""}`;
}

function addItem(type, id, option = "") {
  const product = (type === "book" ? BOOKS : PRODUCTS).find((item) => item.id === id);
  if (!product) return;
  if (type === "product" && (product.sizes.length || product.colors?.length) && !option) {
    const card = document.querySelector(`[data-add-product="${CSS.escape(id)}"]`)?.closest(".product-card");
    card?.querySelector(".product-options")?.classList.add("needs-choice");
    showToast(product.colors?.length ? "يرجى اختيار اللون" : "يرجى اختيار المقاس");
    return;
  }
  if (type === "product" && product.sizes.length && !product.sizes.includes(option)) return;
  if (type === "product" && product.colors?.length && !getProductOption(product, option)) return;
  const current = cart.find((item) => cartKey(item) === cartKey({ type, id, option }));
  if (current && current.quantity >= 50) {
    showToast("الحد الأقصى للكمية 50");
    return;
  }
  if (current) current.quantity += 1;
  else cart.push({ type, id, option, quantity: 1 });
  writeCart();
  showToast("تمت الإضافة إلى السلة");
}

function formatOrderMessage() {
  const lines = cart.map((item) => {
    const product = getItem(item);
    if (!product) return "";
    const optionLabel = formatProductOption(product, item.option);
    const option = optionLabel ? ` (${optionLabel})` : "";
    const name = item.type === "book" ? product.title : product.name;
    return `${name}${option} × ${item.quantity} — ${money(product.price * item.quantity)}`;
  }).filter(Boolean);
  const { subtotal, delivery, total } = calculateCartTotals();
  return `مرحبًا، أرغب بإتمام الطلب:\n${lines.join("\n")}\nالمجموع الفرعي: ${money(subtotal)}\nالتوصيل: ${money(delivery)}\nالإجمالي: ${money(total)}`;
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll(".cart-badge").forEach((badge) => {
    badge.textContent = String(count);
    badge.hidden = count === 0;
  });
  const total = cart.reduce((sum, item) => sum + (getItem(item)?.price || 0) * item.quantity, 0);
  document.querySelectorAll(".cart-total strong").forEach((node) => node.textContent = money(total));
  document.querySelectorAll(".whatsapp-link").forEach((link) => {
    link.href = `https://wa.me/962781382701?text=${encodeURIComponent(formatOrderMessage())}`;
    link.setAttribute("aria-disabled", String(cart.length === 0));
    link.classList.toggle("is-disabled", cart.length === 0);
  });
  document.querySelectorAll(".cart-lines").forEach((container) => {
    container.innerHTML = cart.map((item) => {
      const product = getItem(item);
      if (!product) return "";
      const name = item.type === "book" ? product.title : product.name;
      const image = item.type === "product" ? getProductImage(product, item.option) : product.image;
      const imageTitle = item.type === "product" ? getProductImageTitle(product, item.option) : name;
      const optionLabel = formatProductOption(product, item.option);
      return `<article class="cart-line">${cardImage(image, imageTitle, "cart-line-image")}<div class="cart-line-info"><h3>${escapeHtml(name)}</h3>${optionLabel ? `<span class="cart-option">${escapeHtml(optionLabel)}</span>` : ""}<strong>${money(product.price)}</strong><div class="quantity-control"><button type="button" data-quantity="-1" data-key="${escapeHtml(cartKey(item))}" aria-label="تقليل الكمية">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-key="${escapeHtml(cartKey(item))}" aria-label="زيادة الكمية">+</button><button class="remove-item" type="button" data-remove="${escapeHtml(cartKey(item))}" aria-label="إزالة ${escapeHtml(name)}">إزالة</button></div></div></article>`;
    }).join("");
  });
  document.querySelectorAll(".cart-empty").forEach((node) => node.hidden = cart.length !== 0);
  document.querySelectorAll(".cart-summary").forEach((node) => node.classList.toggle("is-empty", cart.length === 0));
  renderCheckoutSummary();
}

function showToast(message) {
  const toast = document.querySelector(".toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2400);
}

function openCart() {
  const drawer = document.querySelector(".cart-drawer");
  if (!drawer) return;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
  drawer.querySelector(".drawer-close")?.focus();
}

function closeCart() {
  const drawer = document.querySelector(".cart-drawer");
  if (!drawer) return;
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
}

function setupSlider(slider) {
  if (!slider) return;
  const wrapper = slider.closest(".slider-wrap");
  wrapper?.querySelector(".slider-next")?.addEventListener("click", () => slider.scrollBy({ left: -slider.clientWidth * 0.82, behavior: "smooth" }));
  wrapper?.querySelector(".slider-prev")?.addEventListener("click", () => slider.scrollBy({ left: slider.clientWidth * 0.82, behavior: "smooth" }));
  let startX = 0;
  let startScroll = 0;
  let dragging = false;
  slider.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    if (event.target.closest("button")) return;
    dragging = true;
    startX = event.clientX;
    startScroll = slider.scrollLeft;
    slider.classList.add("is-dragging");
    slider.setPointerCapture(event.pointerId);
  });
  slider.addEventListener("pointermove", (event) => {
    if (dragging) slider.scrollLeft = startScroll + (event.clientX - startX);
  });
  const release = () => { dragging = false; slider.classList.remove("is-dragging"); };
  slider.addEventListener("pointerup", release);
  slider.addEventListener("pointercancel", release);
  slider.addEventListener("click", (event) => {
    const optionButton = event.target.closest("[data-product-option]");
    if (optionButton) {
      const button = optionButton;
      const card = button.closest(".product-card");
      card.querySelectorAll("[data-product-option]").forEach((choice) => {
        const selected = choice === button;
        choice.classList.toggle("is-selected", selected);
        choice.setAttribute("aria-pressed", String(selected));
      });
      card.querySelector(".product-options").classList.remove("needs-choice");
      if (button.dataset.image) {
        const image = card.querySelector(".product-image img");
        const imageContainer = card.querySelector(".product-image");
        const placeholder = imageContainer.querySelector(".image-placeholder");
        const title = getProductImageTitle(PRODUCTS.find((product) => product.id === card.querySelector("[data-add-product]")?.dataset.addProduct), button.dataset.option);
        imageContainer.dataset.color = button.dataset.color;
        imageContainer.classList.remove("product-image-yellow", "product-image-white", "product-image-navy");
        imageContainer.classList.add(`product-image-${button.dataset.color}`);
        imageContainer.classList.remove("image-missing");
        image.alt = title;
        placeholder.textContent = title;
        image.onerror = () => imageContainer.classList.add("image-missing");
        image.src = button.dataset.image;
      }
    }
    const bookButton = event.target.closest("[data-add-book]");
    if (bookButton) addItem("book", bookButton.dataset.addBook);
    const productButton = event.target.closest("[data-add-product]");
    if (productButton) {
      const card = productButton.closest(".product-card");
      const selected = card.querySelector("[data-product-option].is-selected");
      addItem("product", productButton.dataset.addProduct, selected?.dataset.option || "");
    }
  });
}

function filterProducts(query) {
  const needle = query.trim().toLocaleLowerCase();
  const searchTargets = document.querySelectorAll(".store-card");
  searchTargets.forEach((card) => {
    const haystack = `${card.dataset.search || ""} ${card.textContent}`.toLocaleLowerCase();
    card.hidden = Boolean(needle) && !haystack.includes(needle);
  });
  document.querySelectorAll(".no-search-results").forEach((node) => node.remove());
  if (needle && ![...searchTargets].some((card) => !card.hidden)) {
    const slider = document.querySelector(".product-slider");
    if (slider) slider.insertAdjacentHTML("beforeend", '<p class="no-search-results">لا توجد نتائج مطابقة</p>');
  }
}

const DELIVERY_FEE = 2.5;

function calculateCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + (getItem(item)?.price || 0) * item.quantity, 0);
  return { subtotal, delivery: cart.length ? DELIVERY_FEE : 0, total: subtotal + (cart.length ? DELIVERY_FEE : 0) };
}

function orderMatchesRequest(savedOrder, customer, items) {
  if (!savedOrder?.customer || !Array.isArray(savedOrder.items)) return false;
  const fields = ["full_name", "email", "phone", "governorate", "address"];
  const normalized = (value) => String(value ?? "").trim();
  const customerMatches = fields.every((field) => {
    const saved = normalized(savedOrder.customer[field]);
    const submitted = normalized(customer[field]);
    return field === "email" ? saved.toLowerCase() === submitted.toLowerCase() : saved === submitted;
  });
  const canonicalItems = (values) => values
    .map((item) => `${item.id}:${item.option || ""}:${Number(item.quantity)}`)
    .sort();
  const itemsMatch = JSON.stringify(canonicalItems(savedOrder.items)) === JSON.stringify(canonicalItems(items));
  return customerMatches && itemsMatch && savedOrder.payment_method === customer.payment_method;
}

function renderCheckoutSummary() {
  if (!document.querySelector("#checkout-form")) return;
  const itemsNode = document.querySelector("#checkout-items");
  const { subtotal, delivery, total } = calculateCartTotals();
  document.querySelector("[data-subtotal]").textContent = money(subtotal);
  document.querySelector("[data-delivery]").textContent = money(delivery);
  document.querySelector("[data-total]").textContent = money(total);
  itemsNode.innerHTML = cart.map((item) => {
    const product = getItem(item);
    if (!product) return "";
    const name = item.type === "book" ? product.title : product.name;
    const image = item.type === "product" ? getProductImage(product, item.option) : product.image;
    const imageTitle = item.type === "product" ? getProductImageTitle(product, item.option) : name;
    const optionLabel = formatProductOption(product, item.option);
    return `<article class="checkout-item">${cardImage(image, imageTitle, "checkout-item-image")}<div><h3>${escapeHtml(name)}</h3>${optionLabel ? `<p>${escapeHtml(optionLabel)}</p>` : ""}<p>الكمية: ${item.quantity}</p></div><strong>${money(product.price * item.quantity)}</strong></article>`;
  }).join("") || '<p class="checkout-empty">سلتك فارغة حاليًا</p>';
  const whatsapp = document.querySelector(".checkout-whatsapp");
  if (whatsapp) {
    whatsapp.href = `https://wa.me/962781382701?text=${encodeURIComponent(formatOrderMessage())}`;
    whatsapp.classList.toggle("is-disabled", cart.length === 0);
    whatsapp.setAttribute("aria-disabled", String(cart.length === 0));
  }
}

function initializeCheckout() {
  const form = document.querySelector("#checkout-form");
  if (!form) return;
  const errorNode = document.querySelector("#checkout-error");
  renderCheckoutSummary();
  const config = window.SUPABASE_CONFIG || {};
  const sdk = window.supabase;
  const backendReady = Boolean(config.url && config.publishableKey && sdk?.createClient);
  let client = null;
  if (backendReady) {
    try {
      client = sdk.createClient(config.url, config.publishableKey);
      initializeAuth(client);
    } catch (error) {
      console.error("Could not initialize Supabase.", error);
      document.querySelector(".account-status").textContent = "تعذر إعداد Supabase. تحقق من رابط المشروع والمفتاح العام.";
      document.querySelector(".account-actions").hidden = true;
      document.querySelector(".account-fields").hidden = true;
    }
  } else {
    const status = document.querySelector(".account-status");
    status.textContent = config.url || config.publishableKey
      ? "تعذر تحميل Supabase. تحقق من الاتصال بالإنترنت ثم أعد تحميل الصفحة."
      : "الشراء متاح كضيف. فعّل Supabase من ملف الإعدادات لحفظ الطلبات والحسابات في قاعدة البيانات.";
    document.querySelector(".account-actions").hidden = true;
    document.querySelector(".account-fields").hidden = true;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity() || cart.length === 0 || form.dataset.submitting === "true") {
      if (cart.length === 0) {
        errorNode.textContent = "أضف منتجًا إلى السلة قبل تأكيد الطلب.";
        errorNode.hidden = false;
      }
      return;
    }
    form.dataset.submitting = "true";
    const submit = form.querySelector(".submit-order");
    submit.disabled = true;
    submit.textContent = "جارٍ حفظ طلبك...";
    errorNode.hidden = true;
    try {
      const customer = Object.fromEntries(new FormData(form).entries());
      const orderItems = cart.map((item) => ({ id: item.id, option: item.option || "", quantity: item.quantity }));
      let order;
      if (client) {
        const { data: { user } } = await client.auth.getUser();
        const requestId = localStorage.getItem("marketers-store-pending-order-id") || crypto.randomUUID();
        localStorage.setItem("marketers-store-pending-order-id", requestId);
        const { data, error } = await client.rpc("create_order", {
          p_customer: {
            full_name: customer.full_name,
            email: customer.email,
            phone: customer.phone,
            governorate: customer.governorate,
            address: customer.address
          },
          p_items: orderItems,
          p_request_id: requestId,
          p_payment_method: customer.payment_method
        });
        if (error) throw error;
        const savedOrder = Array.isArray(data) ? data[0] : data;
        if (!savedOrder?.order_id) throw new Error("لم تُعِد قاعدة البيانات رقم الطلب.");
        if (!savedOrder.customer || !savedOrder.created_at || !savedOrder.payment_method) {
          throw new Error("قاعدة البيانات تستخدم إصدارًا قديمًا. أعد تشغيل supabase/schema.sql ثم حاول مرة أخرى.");
        }
        const matchesCurrentRequest = orderMatchesRequest(savedOrder, customer, orderItems);
        order = {
          id: savedOrder.order_id,
          orderNumber: savedOrder.order_number,
          total: Number(savedOrder.total),
          subtotal: Number(savedOrder.subtotal),
          delivery: Number(savedOrder.delivery),
          customer: savedOrder.customer,
          items: (savedOrder.items || []).map((item) => ({ ...item, price: Number(item.price) })),
          createdAt: savedOrder.created_at,
          paymentMethod: savedOrder.payment_method,
          userId: user?.id || null
        };
        order.matchesCurrentRequest = matchesCurrentRequest;
      } else {
        throw new Error("لم يتم إعداد Supabase بعد. أضف رابط المشروع والمفتاح العام ثم أعد المحاولة.");
      }
      if (order.matchesCurrentRequest) {
        cart = [];
        if (writeCart()) clearPendingOrderId();
      } else {
        clearPendingOrderId();
      }
      renderInvoice(order);
      document.querySelector("#checkout-layout").hidden = true;
      const confirmation = document.querySelector("#order-confirmation");
      confirmation.hidden = false;
      confirmation.textContent = order.matchesCurrentRequest
        ? "تم استلام طلبك"
        : "تم استرجاع الطلب المحفوظ مسبقًا، وبقيت سلتك الحالية كما هي.";
      if (!order.matchesCurrentRequest) {
        const resumeLink = document.createElement("a");
        resumeLink.href = "checkout.html";
        resumeLink.className = "text-link";
        resumeLink.textContent = "متابعة سلتك الحالية";
        confirmation.append(resumeLink);
      }
      document.querySelector("#invoice").hidden = false;
    } catch (error) {
      console.error("Could not save the order.", error);
      errorNode.textContent = "تعذر حفظ الطلب. لم يتم مسح السلة، يرجى المحاولة مرة أخرى.";
      errorNode.hidden = false;
    } finally {
      form.dataset.submitting = "false";
      submit.disabled = false;
      submit.textContent = "تأكيد الطلب";
    }
  });
}

function renderInvoice(order) {
  const invoice = document.querySelector("#invoice");
  if (!invoice) return;
  const customer = order.customer || {};
  const items = order.items || [];
  const paymentLabel = order.paymentMethod === "cash_on_delivery" ? "الدفع عند الاستلام" : "Visa - محاكاة فقط";
  invoice.innerHTML = `<div class="invoice-header"><div><span class="eyebrow">Marketer’s Store</span><h2>فاتورة الطلب</h2></div><button type="button" class="primary-button print-invoice" onclick="window.print()">طباعة الفاتورة</button></div>
    <dl class="invoice-meta"><div><dt>رقم الطلب</dt><dd>${escapeHtml(order.orderNumber || order.id)}</dd></div><div><dt>التاريخ</dt><dd>${escapeHtml(new Date(order.createdAt).toLocaleDateString("ar-JO"))}</dd></div></dl>
    <h3>بيانات العميل</h3><p>${escapeHtml(customer.full_name || "")} · ${escapeHtml(customer.email || "")} · ${escapeHtml(customer.phone || "")}</p><p>${escapeHtml(customer.governorate || "")} · ${escapeHtml(customer.address || "")}</p><p>طريقة الدفع: ${escapeHtml(paymentLabel)}</p>
    <h3>المنتجات</h3><div class="invoice-items">${items.map((item) => {
      const product = PRODUCTS.find((entry) => entry.id === item.id);
      const optionLabel = formatProductOption(product, item.option);
      return `<div><span>${escapeHtml(item.title || item.name)}${optionLabel ? ` (${escapeHtml(optionLabel)})` : ""} × ${item.quantity}</span><strong>${money(item.price * item.quantity)}</strong></div>`;
    }).join("")}</div>
    <div class="invoice-totals"><div><span>المجموع الفرعي</span><strong>${money(order.subtotal)}</strong></div><div><span>التوصيل</span><strong>${money(order.delivery)}</strong></div><div class="grand-total"><span>الإجمالي</span><strong>${money(order.total)}</strong></div></div><p class="invoice-note">لم يتم خصم أي مبلغ</p>`;
}

function initializeAuth(client) {
  const status = document.querySelector(".account-status");
  const fields = document.querySelector(".account-fields");
  const history = document.querySelector(".order-history");
  const buttons = [...document.querySelectorAll("[data-auth]")];
  const emailInput = document.querySelector("#auth-email");
  const passwordInput = document.querySelector("#auth-password");
  const passwordLabel = document.querySelector("#auth-password-label");
  const buttonFor = (action) => buttons.find((button) => button.dataset.auth === action);
  const signOut = document.querySelector('[data-auth="logout"]');
  const updatePassword = document.querySelector('[data-auth="update"]');
  let recoveringPassword = false;
  let accountNotice = "";
  const setStatus = (message) => { status.textContent = message; };
  const setControls = (session) => {
    const signedIn = Boolean(session);
    fields.hidden = signedIn && !recoveringPassword;
    buttonFor("signup").hidden = signedIn || recoveringPassword;
    buttonFor("login").hidden = signedIn || recoveringPassword;
    buttonFor("reset").hidden = signedIn || recoveringPassword;
    updatePassword.hidden = !recoveringPassword;
    signOut.hidden = !signedIn || recoveringPassword;
    history.hidden = !signedIn || recoveringPassword;
    passwordLabel.firstChild.textContent = recoveringPassword ? "كلمة المرور الجديدة" : "كلمة المرور";
    passwordInput.autocomplete = recoveringPassword ? "new-password" : "current-password";
  };
  const updateSession = async () => {
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    const session = data.session;
    setControls(session);
    if (recoveringPassword) {
      setStatus(accountNotice || "أدخل كلمة المرور الجديدة ثم احفظها.");
      return;
    }
    if (accountNotice) setStatus(accountNotice);
    if (session) {
      if (!accountNotice) setStatus(`تم تسجيل الدخول: ${session.user.email}`);
      await loadOrderHistory(client, history);
    } else {
      if (!accountNotice) setStatus("يمكنك إتمام الشراء كضيف، أو تسجيل الدخول لمتابعة طلباتك.");
      history.hidden = true;
    }
  };
  const refreshSession = async () => {
    try {
      await updateSession();
    } catch (error) {
      console.error("Could not refresh account state.", error);
      accountNotice = "تعذر تحديث حالة الحساب. يرجى إعادة تحميل الصفحة.";
      setStatus(accountNotice);
    }
  };
  const isConfiguredRedirect = () => new URL("checkout.html", window.location.href).toString();
  buttons.forEach((button) => button.addEventListener("click", async () => {
    if (button.hidden || button.disabled) return;
    button.disabled = true;
    try {
      const action = button.dataset.auth;
      const email = emailInput.value.trim();
      const password = passwordInput.value;
      const needsEmail = ["signup", "login", "reset"].includes(action);
      if (needsEmail && !email) {
        accountNotice = "أدخل البريد الإلكتروني.";
        setStatus(accountNotice);
        emailInput.focus();
        return;
      }
      if (needsEmail && !emailInput.checkValidity()) {
        emailInput.reportValidity();
        return;
      }
      if (action === "login" && !password) {
        accountNotice = "أدخل كلمة المرور.";
        setStatus(accountNotice);
        passwordInput.focus();
        return;
      }
      accountNotice = "";
      let result;
      let shouldRefresh = true;
      if (action === "signup") {
        if (password.length < 8) throw new Error("يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.");
        result = await client.auth.signUp({ email, password, options: { emailRedirectTo: isConfiguredRedirect() } });
        if (!result.error && !result.data.session) {
          shouldRefresh = false;
          accountNotice = "تحقق من بريدك الإلكتروني لإكمال التسجيل.";
        }
      } else if (action === "login") {
        result = await client.auth.signInWithPassword({ email, password });
      } else if (action === "reset") {
        result = await client.auth.resetPasswordForEmail(email, { redirectTo: isConfiguredRedirect() });
        if (!result.error) {
          shouldRefresh = false;
          accountNotice = "أرسلنا رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني.";
        }
      } else if (action === "update") {
        if (password.length < 8) throw new Error("يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.");
        result = await client.auth.updateUser({ password });
        if (!result.error) {
          recoveringPassword = false;
          accountNotice = "تم تحديث كلمة المرور.";
        }
      } else if (action === "logout") {
        result = await client.auth.signOut();
        if (!result.error) {
          recoveringPassword = false;
          accountNotice = "";
          passwordInput.value = "";
        }
      }
      if (result?.error) throw result.error;
      if (shouldRefresh) await refreshSession();
      else setStatus(accountNotice);
    } catch (error) {
      console.error("Account action failed.", error);
      accountNotice = error.message || "تعذر تنفيذ العملية. يرجى المحاولة مرة أخرى.";
      setStatus(accountNotice);
    } finally {
      button.disabled = false;
    }
  }));
  client.auth.onAuthStateChange((event) => {
    if (event === "PASSWORD_RECOVERY") {
      recoveringPassword = true;
      accountNotice = "أدخل كلمة المرور الجديدة ثم احفظها.";
    } else if (event === "SIGNED_OUT") {
      recoveringPassword = false;
      accountNotice = "";
    }
    window.setTimeout(() => void refreshSession(), 0);
  });
  void refreshSession();
}

async function loadOrderHistory(client, container) {
  const { data: { user } } = await client.auth.getUser();
  if (!user) return;
  const { data, error } = await client.from("orders").select("id, order_number, total, status, created_at").eq("user_id", user.id).order("created_at", { ascending: false });
  if (error) {
    console.error("Could not load order history.", error);
    document.querySelector(".account-status").textContent = "تعذر تحميل الطلبات السابقة. حاول تسجيل الدخول من جديد.";
    return;
  }
  const list = container.querySelector("ul");
  list.innerHTML = data.map((order) => `<li><span>${escapeHtml(order.order_number)} · ${new Date(order.created_at).toLocaleDateString("ar-JO")} · ${escapeHtml(order.status)}</span><strong>${money(order.total)}</strong></li>`).join("") || "<li>لا توجد طلبات سابقة.</li>";
  container.hidden = false;
}

function initialize() {
  document.querySelectorAll("[data-year]").forEach((node) => node.textContent = String(new Date().getFullYear()));
  document.querySelectorAll(".brand img").forEach((image) => image.addEventListener("error", () => {
    image.closest(".brand")?.classList.add("logo-missing");
  }, { once: true }));
  const currentPageLink = document.querySelector(`[data-nav="${document.body.dataset.page}"]`);
  currentPageLink?.classList.add("is-current");
  currentPageLink?.setAttribute("aria-current", "page");

  const bookSlider = document.querySelector("#book-slider");
  if (bookSlider) bookSlider.innerHTML = BOOK_ORDER.map((number) => renderBookCard(BOOKS[number - 1])).join("");
  const productSlider = document.querySelector("#product-slider");
  if (productSlider) productSlider.innerHTML = PRODUCTS.filter((product) => !product.colors?.length).map(renderProductCard).join("");
  const cupGrid = document.querySelector("#cup-grid");
  if (cupGrid) cupGrid.innerHTML = PRODUCTS.filter((product) => product.colors?.length).map(renderProductCard).join("");
  const featuredBooks = document.querySelector("#featured-books-grid");
  if (featuredBooks) featuredBooks.innerHTML = BOOKS.slice(0, 3).map(renderBookCard).join("");
  const featuredProducts = document.querySelector("#featured-products-grid");
  if (featuredProducts) {
    const cup = PRODUCTS.find((product) => product.colors?.length);
    featuredProducts.innerHTML = [cup, ...PRODUCTS.filter((product) => !product.colors?.length).slice(0, 2)].map(renderProductCard).join("");
  }

  document.querySelectorAll(".product-slider").forEach((slider) => setupSlider(slider));
  document.querySelectorAll(".featured-grid").forEach((grid) => setupSlider(grid));
  renderCart();

  document.querySelectorAll(".card-image img").forEach((image) => image.addEventListener("error", () => {
    image.closest(".card-image")?.classList.add("image-missing");
  }, { once: true }));

  document.querySelectorAll(".cart-toggle").forEach((button) => button.addEventListener("click", openCart));
  document.querySelector(".drawer-close")?.addEventListener("click", closeCart);
  document.querySelector(".drawer-backdrop")?.addEventListener("click", closeCart);
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeCart(); });

  document.querySelectorAll(".cart-lines").forEach((container) => container.addEventListener("click", (event) => {
    const remove = event.target.closest("[data-remove]");
    if (remove) cart = cart.filter((item) => cartKey(item) !== remove.dataset.remove);
    const quantity = event.target.closest("[data-quantity]");
    if (quantity) {
      const item = cart.find((entry) => cartKey(entry) === quantity.dataset.key);
      if (item && quantity.dataset.quantity === "1" && item.quantity >= 50) {
        showToast("الحد الأقصى للكمية 50");
        return;
      }
      if (item) item.quantity += Number(quantity.dataset.quantity);
      cart = cart.filter((entry) => entry.quantity > 0);
    }
    if (remove || quantity) writeCart();
  }));

  document.querySelectorAll(".menu-toggle").forEach((button) => button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
    button.closest(".header-inner").classList.toggle("menu-open", open);
  }));
  document.querySelectorAll(".search-toggle").forEach((button) => button.addEventListener("click", () => {
    const panel = button.closest(".header-inner").querySelector(".search-panel");
    const open = panel.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(open));
    if (open) panel.querySelector("input")?.focus();
  }));
  document.querySelectorAll(".search-panel").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const query = form.querySelector("input").value.trim();
      filterProducts(query);
      if (!query) return;
      const booksMatch = BOOKS.some((book) => `${book.title} ${book.author}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
      const productsMatch = PRODUCTS.some((product) => `${product.name} ${product.description}`.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
      const current = document.body.dataset.page;
      const targetPage = current === "home" ? (booksMatch ? "books.html" : productsMatch ? "products.html" : "") : current === "books" && !booksMatch && productsMatch ? "products.html" : current === "products" && !productsMatch && booksMatch ? "books.html" : "";
      if (targetPage) window.location.href = `${targetPage}?q=${encodeURIComponent(query)}`;
    });
    form.querySelector("input")?.addEventListener("input", (event) => filterProducts(event.target.value));
  });
  const homeSearchQuery = new URLSearchParams(window.location.search).get("q");
  if (document.body.dataset.page === "home" && homeSearchQuery) {
    const target = BOOKS.some((book) => `${book.title} ${book.author}`.toLocaleLowerCase().includes(homeSearchQuery.toLocaleLowerCase())) ? "books.html" : "products.html";
    window.location.replace(`${target}?q=${encodeURIComponent(homeSearchQuery)}`);
  }
  const searchQuery = new URLSearchParams(window.location.search).get("q");
  if (searchQuery) {
    document.querySelectorAll(".search-panel input").forEach((input) => input.value = searchQuery);
    filterProducts(searchQuery);
  }
  window.addEventListener("storage", (event) => {
    if (event.key === CART_KEY) {
      cart = readCart();
      renderCart();
    }
  });
  initializeCheckout();
  document.querySelectorAll(".hero-book img").forEach((image) => image.addEventListener("error", () => {
    const card = image.closest(".hero-book");
    card?.classList.add("image-missing");
    const placeholder = card?.querySelector(".image-placeholder");
    if (placeholder) placeholder.hidden = false;
  }, { once: true }));
}

document.addEventListener("DOMContentLoaded", initialize);
