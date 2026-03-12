function toggleMenu() {
  const navList = document.querySelector('.nav-list');
  const menuToggle = document.querySelector('.menu-toggle');
  if (navList && menuToggle) {
    navList.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', navList.classList.contains('active'));
  }
}


document.addEventListener('click', (e) => {
  const navList = document.querySelector('.nav-list');
  const menuToggle = document.querySelector('.menu-toggle');
  if (navList && menuToggle && !navList.contains(e.target) && !menuToggle.contains(e.target)) {
    navList.classList.remove('active');
  }
});


window.addEventListener('resize', () => {
  if (window.innerWidth > 768) {
    const navList = document.querySelector('.nav-list');
    if (navList) {
      navList.classList.remove('active');
    }
  }
});


let currentFontSize = 16;

function increaseFont() {
  if (currentFontSize < 24) { 
    currentFontSize += 2;
    document.documentElement.style.fontSize = currentFontSize + 'px';
    localStorage.setItem('lovingHomesFontSize', currentFontSize);
  }
}

function decreaseFont() {
  if (currentFontSize > 12) { 
    currentFontSize -= 2;
    document.documentElement.style.fontSize = currentFontSize + 'px';
    localStorage.setItem('lovingHomesFontSize', currentFontSize);
  }
}

const translations = {
  ar: {
    
    home: "الرئيسية",
    about: "من نحن",
    services: "الخدمات",
    packages: "الباقات",
    gallery: "معرض الصور",
    video: "الفيديو",
    faq: "الأسئلة الشائعة",
    booking: "الحجز",
    contact: "اتصل بنا",
    
    
    logo: "Loving Homes",
    
    
    heroTitle: "فندق بيوت الحب للكلاب في هونغ كونغ",
    heroDesc: "نقدم تجربة إقامة فاخرة ومتكاملة لرفيقك الوفي، مع رعاية على مدار الساعة، ومرافق متميزة، وخدمات مهنية، واهتمام بالتفاصيل التي تضمن راحة وسلامة غير مسبوقة.",
    heroList: ["✔ غرف فاخرة", "✔ رقابة بيطرية على مدار الساعة", "✔ أنشطة ترفيهية يومية", "✔ صور ومقاطع فيديو مباشرة لأصحاب الحيوانات"],
    viewPackages: "عرض الباقات",
    bookNow: "احجز الآن",
    
    
    whyChoose: "لماذا تختار بيوت الحب؟",
    luxuryFacilities: "مرافق فاخرة",
    luxuryDesc: "غرف واسعة مع التدفئة والتبريد، وتلفزيون، وإضاءة ناعمة، ومناطق داخلية وخارجية للعب.",
    veterinaryCare: "رعاية بيطرية 24/7",
    veterinaryDesc: "فريق متخصص يراقب صحة كلبك على مدار الساعة لضمان أقصى درجات السلامة.",
    recreationalActivities: "أنشطة ترفيهية",
    recreationalDesc: "تمارين، ألعاب ذهنية، جلسات استرخاء، ومشي في الطبيعة.",
    liveUpdates: "تحديثات مباشرة",
    liveUpdatesDesc: "صور ومقاطع فيديو يومية ترسل مباشرة إلى هاتفك لاطمئنانك.",
  
    
    ourFacilities: "مرافقنا",
    facilitiesList: [
      "خدمات سبا وعناية مهنية.",
      "غرف فندقية مجهزة خصيصاً.",
      "مساحات خضراء للعب والاسترخاء.",
      "مسار agility والتدريب.",
      "خدمة الاستلام والتوصيل.",
      "كاميرات مراقبة على مدار الساعة."
    ],
    
    
    stayPackages: "باقات الإقامة",
    premiumPackage: "الباقة الذهبية",
    premiumDesc: "أعلى مستوى من الفخامة، أنشطة يومية، مساحة خاصة، تحديثات مستمرة.",
    classicPackage: "الباقة الكلاسيكية",
    classicDesc: "راحة ممتازة، أنشطة أساسية، مراقبة يومية.",
    dayPassPackage: "باقة اليوم الواحد",
    dayPassDesc: "أنشطة ممتعة، وقت للعب، ورعاية طوال اليوم.",
    viewDetails: "عرض التفاصيل",
    
    
    ctaTitle: "هل أنت مستعد لمنح كلبك تجربة فندقية لا تُنسى؟",
    ctaDesc: "املأ نموذج الحجز وسنتواصل معك فوراً لتأكيد التفاصيل.",
    startBooking: "ابدأ الحجز",
    ctaTitle2: "هل أنت مستعد لمنح كلبك أفضل رعاية؟",
    ctaDesc2: "اختر الخدمة المناسبة وابدأ الحجز الآن.",
    ctaTitle3: "هل أنت مستعد لمنح كلبك إقامة فاخرة؟",
    ctaDesc3: "اختر الباقة المناسبة وابدأ الحجز الآن.",
    
    
    footerDesc: "فندق كلاب فاخر في هونغ كونغ يوفر بيئة آمنة ومريحة لرفيقك الوفي.",
    quickLinks: "روابط سريعة",
    contactInfo: "اتصل بنا",
    location: "هونغ كونغ",
    email: "info@lovinghomes.hk",
    phone: "+852 0000 0000",
    copyright: "© 2025 بيوت الحب. جميع الحقوق محفوظة.",
    hours: "24 ساعة يومياً",
    
    
    langEn: "English",
    langAr: "عربي",
    
    
    videoTitle: "مقاطعنا المرئية",
    videoDesc: "شاهد مقطعنا الترويجي لمرافقنا وخدماتنا المذهلة في بيوت الحب للكلاب.",
    videoHeading: "اكتشف بيوت الحب",
    videoAboutTitle: "حول هذا الفيديو",
    videoAboutDesc1: "يُظهر هذا الفيديو الترويجي المرافق الفاخرة والرعاية الاستثنائية المقدمة في فندق بيوت الحب للكلاب في هونغ كونغ. شاهد أثناء نقوم بجولة في غرفنا المتميزة، ومرافق السبا، ومناطق اللعب الخارجية، والخدمات المهنية التي تضمن لأحبائك أفضل تجربة إقامة ممكنة.",
    videoAboutDesc2: "نقدم رعاية شاملة لكلبك تشمل الإشراف البيطرية على مدار الساعة، والأنشطة الترفيهية اليومية، والتحديثات المباشرة لصاحب الحيوان الأليف. كل كلب يُعامل كعائلة، مع توفير الغذاء الصحي، والتمارين، واللعب الآمن في مناطقنا الداخلية والخارجية.",
    videoCtaTitle: "هل أنت مستعد لمنح كلبك تجربة فاخرة؟",
    videoCtaDesc: "احجز الآن ودع صديقك الفروي يتمتع بعطلته الأحلام!",
    bookNowBtn: "احجز الآن",
    
    
    play: "▶ تشغيل",
    pause: "⏸ إيقاف",
    restart: "⏮ إعادة",
    seek: "البحث:",
    
    
    ttsStart: "استمع",
    ttsStop: "أوقف",
    
    
    aboutTitle: "من نحن",
    aboutDesc: "وجهتك الأولى للكلاب الفاخرة والآمنة في هونغ كونغ. نوفر بيئة متطورة وخدمات شاملة ورعاية كاملة تضمن الراحة والسلامة لرفيقك الوفي.",
    whoWeAre: "من نحن",
    whoWeAreDesc: "فندق بيوت الحب هو فندق فاخر مخصص للكلاب، مصمم لتوفير أعلى مستويات الرعاية في بيئة آمنة ومجهزة بالكامل. نؤمن بأن الكلاب تستحق العلاج الفاخر، ولهذا نقدم خدمات متكاملة تجمع بين الفخامة والمتعة والمراقبة الصحية المستمرة.",
    ourVision: "رؤيتنا",
    ourVisionDesc: "أن نكون الوجهة الأولى للكلاب التي تبحث عن إقامة فاخرة وخدمات عالية الجودة وتجربة مريحة تمنح أصحابها الطمأنينة.",
    ourMission: "رسالتنا",
    ourMissionDesc: "تقديم خدمات فندقية شاملة للكلاب، تشمل الرعاية الصحية والأنشطة الترفيهية والمراقبة اليومية والاهتمام بالتفاصيل لضمان تجربة إقامة لا تُنسى.",
    ourValues: "قيمنا",
    value1: "الفخامة أولاً - لأن كلبك يستحق الأفضل.",
    value2: "السلامة - مراقبة مستمرة على مدار الساعة.",
    value3: "الجودة - خدمات مهنية بمعايير عالية.",
    value4: "الرعاية - كل كلب يُعامل كعائلة.",
    value5: "الشفافية - تحديثات وصور يومية لأصحاب الحيوانات.",
    whyChooseUs: "لماذا تختارنا؟",
    reason1: "مرافق فندقية فاخرة ومجهزة بالكامل.",
    reason2: "فريق متخصص في رعاية الكلاب.",
    reason3: "أنشطة ترفيهية متنوعة يومية.",
    reason4: "مراقبة بيطرية على مدار الساعة.",
    reason5: "صور وتحديثات مباشرة لأصحاب الحيوانات.",
    reason6: "خدمة الاستلام والتوصيل.",
    
    
    servicesTitle: "خدمات بيوت الحب",
    servicesDesc: "نقدم مجموعة واسعة من الخدمات الفاخرة المصممة خصيصاً لتوفير الراحة والرعاية والصحة لرفيقك الوفي طوال فترة إقامته.",
    mainServices: "خدماتنا الرئيسية",
    service1: "الإقامة اليومية",
    service1Desc: "إقامة آمنة ومريحة للكلاب خلال النهار، تشمل اللعب والترفيه والمراقبة المستمرة لضمان الراحة الكاملة.",
    service2: "الإقامة طويلة المدى",
    service2Desc: "باقات مخصصة للإقامة طويلة المدى تشمل الرعاية الصحية والأنشطة اليومية والتحديثات المباشرة لصاحب الكلب.",
    service3: "التمريض والسبا",
    service3Desc: "خدمات تمريض احترافية تشمل الاستحمام والتجفيف وقص الشعر والتصميم بأعلى جودة.",
    service4: "خدمة الاستلام والتوصيل",
    service4Desc: "نقل آمن ومريح من وإلى الفندق، مع مراقبة كاملة لضمان وصول الكلب بأمان وراحة.",
    service5: "الخدمات البيطرية",
    service5Desc: "مراقبة صحية على مدار الساعة، فحوصات دورية، واستجابة فورية لأي طوارئ.",
    service6: "الأنشطة الترفيهية",
    service6Desc: "جلسات لعب، تمارين، مسار agility، ألعاب ذهنية، وأنشطة ممتعة مصممة لتحسين مزاج وصحة كلبك.",
    
    
    faqTitle: "الأسئلة الشائعة",
    faqDesc: "ستجد هنا إجابات على الأسئلة الأكثر شيوعاً من عملائنا حول خدماتنا والحجز والإقامة والرعاية في الفندق.",
    commonQuestions: "الأسئلة الأكثر شيوعاً",
    faq1Q: "ما هي متطلبات الحجز؟",
    faq1A: "تحتاج إلى تقديم معلومات أساسية عن الكلب وتواريخ التطعيم وتفاصيل اتصال صاحب الحيوان.",
    faq2Q: "هل يمكنني إلغاء الحجز؟",
    faq2A: "نعم، يمكنك الإلغاء حتى 24 ساعة قبل الوصول المحدد دون أي رسوم إضافية.",
    faq3Q: "هل يمكنني تعديل تاريخ الحجز؟",
    faq3A: "نعم، يمكنك بسهولة تعديل الحجز بالاتصال بنا عبر الهاتف أو البريد الإلكتروني.",
    faq4Q: "هل هناك إشراف بيطرية؟",
    faq4A: "نعم، لدينا فريق بيطرية متاح على مدار الساعة لمراقبة صحة الكلاب.",
    faq5Q: "هل يتم إرسال صور وتحديثات يومية؟",
    faq5A: "نعم، نرسل صور ومقاطع فيديو يومية لصاحب الكلب لإبقائك على اطلاع بحالة حيوانك الأليف.",
    faq6Q: "هل توجد خدمة استلام؟",
    faq6A: "نعم، نوفر خدمة الاستلام والتوصيل عند الطلب.",
    
    
    bookingTitle: "نموذج الحجز",
    bookingDesc: "املأ المعلومات أدناه وسنتواصل معك لتأكيد الحجز وترتيب التفاصيل المناسبة لإقامة كلبك.",
    bookingInfo: "معلومات الحجز",
    ownerName: "اسم صاحب الكلب",
    ownerNamePlaceholder: "أدخل اسمك الكامل",
    phone: "رقم الهاتف",
    email: "البريد الإلكتروني",
    dogName: "اسم الكلب",
    dogNamePlaceholder: "اسم الكلب",
    dogBreed: "سلالة الكلب",
    dogBreedPlaceholder: "مثال: هusky، golden، poodle",
    age: "العمر",
    agePlaceholder: "عمر الكلب بالسنوات",
    selectPackage: "اختر الباقة",
    selectPackageOption: "اختر الباقة",
    premiumPackage: "الباقة الذهبية",
    classicPackage: "الباقة الكلاسيكية",
    dayPassPackage: "باقة اليوم الواحد",
    customPackage: "باقة مخصصة",
    arrivalDate: "تاريخ الوصول",
    departureDate: "تاريخ المغادرة",
    notes: "ملاحظات إضافية",
    notesPlaceholder: "اكتب أي متطلبات أو احتياجات خاصة",
    submitBtn: "إرسال الطلب",
    
    
    packagesTitle: "باقات الإقامة",
    packagesDesc: "اختر الباقة المناسبة لرفيقك الوفي واستمتع بالخدمات الفاخرة وتجربة إقامة لا تُنسى في بيوت الحب.",
    availableOptions: "خيارات الإقامة المتاحة",
    bookPremium: "احجز الذهبية",
    bookClassic: "احجز الكلاسيكية",
    bookDayPass: "احجز اليومية",
    customPackages: "باقات مخصصة",
    customDesc: "إذا كان كلبك يحتاج رعاية خاصة أو إقامة طويلة المدى، يمكننا تصميم باقة مخصصة تلبي احتياجاته بالكامل.",
    bookCustom: "احجز المخصصة",
    contactForCustom: "اتصل بنا للباقات المخصصة",
    premium1: "غرفة فاخرة مع تدفئة وتبريد",
    premium2: "6 أنشطة ترفيهية يومياً",
    premium3: "صور وتحديثات مباشرة لصاحب الكلب",
    premium4: "وجبات صحية مخصصة",
    premium5: "جلسات تمريض واستحمام",
    classic1: "غرفة مريحة ومجهزة بالكامل",
    classic2: "4 أنشطة يومياً",
    classic3: "تحديثات يومية",
    classic4: "وجبات صحية",
    dayPass1: "3 أنشطة ترفيهية يومياً",
    dayPass2: "منطقة اللعب الخارجية",
    dayPass3: "مسار agility",
    dayPass4: "جلسات ترفيه قصيرة",
    custom1: "خدمات إضافية عند الطلب",
    custom2: "مراقبة صحية خاصة",
    custom3: "أنشطة مخصصة",
    custom4: "خيارات الإقامة طويلة المدى",
    
    
    contactTitle: "اتصل بنا",
    contactDesc: "يسعدنا hearing منك في أي وقت. فريق بيوت الحب جاهز للإجابة على جميع أسئلتك.",
    yourName: "اسمك الكامل",
    namePlaceholder: "أدخل اسمك",
    message: "رسالتك",
    messagePlaceholder: "اكتب رسالتك هنا",
    sendBtn: "إرسال الرسالة",
    
    
    galleryTitle: "معرض الصور",
    galleryDesc: "اكتشف أجواء بيوت الحب من خلال مجموعتنا من الصور التي تعكس الفخامة والراحة والمتعة التي نقدمها للكلاب.",
    photosTitle: "صور مرافقنا",
    gallery1: "غرفة فندقية فاخرة ومجهزة بالكامل تضمن راحة الكلب.",
    gallery2: "منطقة اللعب الخارجية الواسعة مغطاة بالعشب الاصطناعي.",
    gallery3: "منطقة السبا والعناية المهنية لرعاية الكلب.",
    gallery4: "أنشطة ترفيهية ممتعة لتحسين مزاج الكلب.",
    gallery5: "مسار agility مخصص لتدريب وممارسة التمارين للكلاب.",
    gallery6: "مساحة خضراء مريحة للعب والاسترخاء.",
    watchVideo: "شاهد مقطعنا الترويجي"
  },
  en: {
    
    home: "Home",
    about: "About",
    services: "Services",
    packages: "Packages",
    gallery: "Gallery",
    video: "Video",
    faq: "FAQ",
    booking: "Booking",
    contact: "Contact",
    
    
    logo: "Loving Homes",
    
    
    heroTitle: "Loving Homes Dog Hotel in Hong Kong",
    heroDesc: "We provide a luxurious and comprehensive stay experience for your loyal companion, with 24-hour care, premium facilities, professional services, and attention to detail that ensures unparalleled comfort and wellbeing.",
    heroList: ["✔ Luxury Hotel Rooms", "✔ 24/7 Veterinary Supervision", "✔ Daily Recreational Activities", "✔ Live Photos & Videos Updates for Owners"],
    viewPackages: "View Packages",
    bookNow: "Book Now",
    

    whyChoose: "Why Choose Loving Homes?",
    luxuryFacilities: "Luxury Facilities",
    luxuryDesc: "Spacious rooms with heating/cooling, TV, soft lighting, and indoor/outdoor play areas.",
    veterinaryCare: "24/7 Veterinary Care",
    veterinaryDesc: "A specialized team monitors your dog's health around the clock to ensure maximum safety.",
    recreationalActivities: "Recreational Activities",
    recreationalDesc: "Exercises, brain games, relaxation sessions, and nature walks.",
    liveUpdates: "Live Updates",
    liveUpdatesDesc: "Daily photos and videos sent directly to your phone so you can stay reassured.",
    
    
    ourFacilities: "Our Facilities",
    facilitiesList: [
      "Professional spa and grooming services.",
      "Private fully-equipped hotel rooms.",
      "Green spaces for play and relaxation.",
      "Agility and training course.",
      "Pick-up and delivery service.",
      "24-hour surveillance cameras."
    ],
    
    
    stayPackages: "Stay Packages",
    premiumPackage: "Premium Package",
    premiumDesc: "Highest level of luxury, daily activities, private space, continuous updates.",
    classicPackage: "Classic Package",
    classicDesc: "Excellent comfort, basic activities, daily monitoring.",
    dayPassPackage: "Day Pass Package",
    dayPassDesc: "Fun activities, playtime, and care throughout the day.",
    viewDetails: "View Details",
    
    
    ctaTitle: "Ready to Give Your Dog an Unforgettable Hotel Experience?",
    ctaDesc: "Fill out the booking form and we will contact you immediately to confirm the details.",
    startBooking: "Start Booking",
    ctaTitle2: "Ready to Give Your Dog the Best Care?",
    ctaDesc2: "Choose the suitable service and start booking now.",
    ctaTitle3: "Ready to Give Your Dog a Luxurious Stay?",
    ctaDesc3: "Choose the right package and start booking now.",
    
    
    footerDesc: "A luxury dog hotel in Hong Kong providing a safe and comfortable environment for your loyal companion.",
    quickLinks: "Quick Links",
    contactInfo: "Contact",
    location: "Hong Kong",
    email: "info@lovinghomes.hk",
    phone: "+852 0000 0000",
    copyright: "© 2025 Loving Homes. All Rights Reserved.",
    hours: "24 hours a day",
    
    
    langEn: "English",
    langAr: "عربي",
    
    
    videoTitle: "Our Videos",
    videoDesc: "Watch our promotional video to see the amazing facilities and services we offer at Loving Homes for dogs.",
    videoHeading: "Experience Loving Homes",
    videoAboutTitle: "About This Video",
    videoAboutDesc1: "This promotional video showcases the luxurious facilities and exceptional care provided at Loving Homes dog hotel in Hong Kong. Watch as we take you through our premium rooms, spa facilities, outdoor play areas, and professional services that ensure your beloved companion has the best possible stay experience.",
    videoAboutDesc2: "We provide comprehensive care for your dog including 24/7 veterinary supervision, daily recreational activities, and live updates for pet owners. Every dog is treated like family, with healthy food, exercise, and safe play in our indoor and outdoor areas.",
    videoCtaTitle: "Ready to Give Your Dog a Luxurious Experience?",
    videoCtaDesc: "Book now and let your furry friend enjoy their dream vacation!",
    bookNowBtn: "Book Now",
    
    
    play: "▶ Play",
    pause: "⏸ Pause",
    restart: "⏮ Restart",
    seek: "Seek:",
    
    
    ttsStart: "Listen",
    ttsStop: "Stop",
    
    
    aboutTitle: "About Us",
    aboutDesc: "Your premier destination for luxurious and safe dog boarding in Hong Kong. We provide a sophisticated environment, professional services, and comprehensive care that ensures comfort and wellbeing for your loyal companion.",
    whoWeAre: "Who We Are",
    whoWeAreDesc: "Loving Homes is a luxury hotel dedicated to dogs, designed to provide the highest levels of comfort and care in a safe and fully equipped environment. We believe dogs deserve premium treatment, which is why we offer integrated services combining luxury, fun, and continuous health monitoring.",
    ourVision: "Our Vision",
    ourVisionDesc: "To be the premier destination for dogs seeking luxury accommodation, high-quality services, and a comfortable experience that gives their owners peace of mind.",
    ourMission: "Our Mission",
    ourMissionDesc: "Providing comprehensive hotel services for dogs, including health care, recreational activities, daily monitoring, and attention to detail to ensure an unforgettable stay experience.",
    ourValues: "Our Values",
    value1: "Luxury First - Because your dog deserves the best.",
    value2: "Safety - Continuous monitoring around the clock.",
    value3: "Quality - Professional services with high standards.",
    value4: "Care - Every dog is treated like family.",
    value5: "Transparency - Daily updates and photos for owners.",
    whyChooseUs: "Why Choose Us?",
    reason1: "Fully equipped luxury hotel facilities.",
    reason2: "Specialized team for dog care.",
    reason3: "Daily diverse recreational activities.",
    reason4: "24/7 veterinary monitoring.",
    reason5: "Live photos and updates for owners.",
    reason6: "Pick-up and delivery service.",
    
    
    servicesTitle: "Loving Homes Services",
    servicesDesc: "We offer a wide range of luxury services designed specifically to provide comfort, care, and wellbeing for your loyal companion throughout their stay.",
    mainServices: "Our Main Services",
    service1: "Daily Boarding",
    service1Desc: "Safe and comfortable boarding for dogs during the day, including play, entertainment, and continuous monitoring to ensure complete comfort.",
    service2: "Long-Term Stays",
    service2Desc: "Customized packages for long-term stays including health care, daily activities, and direct updates for the dog owner.",
    service3: "Grooming & Spa",
    service3Desc: "Professional grooming services including bathing, drying, hair cutting, and styling with the highest quality.",
    service4: "Pick-up Service",
    service4Desc: "Safe and comfortable transportation to and from the hotel, with complete monitoring to ensure the dog arrives safely and comfortably.",
    service5: "Veterinary Services",
    service5Desc: "24-hour health monitoring, regular check-ups, and immediate response to any emergency.",
    service6: "Recreational Activities",
    service6Desc: "Play sessions, exercises, agility course, brain games, and fun activities designed to improve your dog's mood and health.",
    
  
    faqTitle: "Frequently Asked Questions",
    faqDesc: "Here you'll find answers to the most common questions from our customers about our services, booking, accommodation, and care at the hotel.",
    commonQuestions: "Most Common Questions",
    faq1Q: "What are the booking requirements?",
    faq1A: "You need to provide basic dog information, vaccination dates, and owner contact details.",
    faq2Q: "Can I cancel my booking?",
    faq2A: "Yes, you can cancel up to 24 hours before the scheduled arrival with no additional fees.",
    faq3Q: "Can I modify my booking date?",
    faq3A: "Yes, you can easily modify your booking by contacting us via phone or email.",
    faq4Q: "Is there veterinary supervision?",
    faq4A: "Yes, we have a veterinary team available 24 hours a day to monitor the dogs' health.",
    faq5Q: "Are daily photos and updates sent?",
    faq5A: "Yes, we send daily photos and videos to the dog owner to keep you updated on your pet's condition.",
    faq6Q: "Is there a pick-up service?",
    faq6A: "Yes, we provide pick-up and delivery service upon request.",
    
    
    bookingTitle: "Booking Form",
    bookingDesc: "Fill in the information below and we will contact you to confirm the booking and arrange the suitable details for your dog's stay.",
    bookingInfo: "Booking Information",
    ownerName: "Owner's Name",
    ownerNamePlaceholder: "Enter your full name",
    phone: "Phone Number",
    email: "Email Address",
    dogName: "Dog's Name",
    dogNamePlaceholder: "Dog's name",
    dogBreed: "Dog Breed",
    dogBreedPlaceholder: "Example: Husky, Golden, Poodle",
    age: "Age",
    agePlaceholder: "Dog's age in years",
    selectPackage: "Select Package",
    selectPackageOption: "Select Package",
    premiumPackage: "Premium Package",
    classicPackage: "Classic Package",
    dayPassPackage: "Day Pass Package",
    customPackage: "Custom Package",
    arrivalDate: "Arrival Date",
    departureDate: "Departure Date",
    notes: "Additional Notes",
    notesPlaceholder: "Write any special requirements or needs",
    submitBtn: "Submit Request",
    
    
    packagesTitle: "Stay Packages",
    packagesDesc: "Choose the right package for your loyal companion and enjoy luxurious services and an unforgettable stay experience at Loving Homes.",
    availableOptions: "Available Stay Options",
    bookPremium: "Book Premium",
    bookClassic: "Book Classic",
    bookDayPass: "Book Day Pass",
    customPackages: "Custom Packages",
    customDesc: "If your dog needs special care or long-term stay, we can design a custom package that fully meets their needs.",
    bookCustom: "Book Custom",
    contactForCustom: "Contact Us for Custom Packages",
    premium1: "Luxury room with heating and cooling",
    premium2: "6 recreational activities daily",
    premium3: "Live photos and updates for owner",
    premium4: "Customized healthy meals",
    premium5: "Grooming and bathing sessions",
    classic1: "Comfortable fully-equipped room",
    classic2: "4 daily activities",
    classic3: "Daily updates",
    classic4: "Healthy meals",
    dayPass1: "3 daily activities",
    dayPass2: "Outdoor play area",
    dayPass3: "Agility course",
    dayPass4: "Short entertainment sessions",
    custom1: "Additional services on request",
    custom2: "Special health monitoring",
    custom3: "Customized activities",
    custom4: "Long-term stay options",
    
    
    contactTitle: "Contact Us",
    contactDesc: "We would be happy to hear from you at any time. The Loving Homes team is ready to answer all your questions.",
    yourName: "Your Full Name",
    namePlaceholder: "Enter your name",
    message: "Your Message",
    messagePlaceholder: "Write your message here",
    sendBtn: "Send Message",
    
    
    galleryTitle: "Gallery",
    galleryDesc: "Discover the atmosphere of Loving Homes through our collection of photos that reflect the luxury, comfort, and fun we provide for dogs.",
    photosTitle: "Photos of Our Facilities",
    gallery1: "Fully equipped luxury hotel room ensuring dog's comfort.",
    gallery2: "Spacious outdoor play area covered with artificial grass.",
    gallery3: "Professional spa and grooming area for dog's care.",
    gallery4: "Fun recreational activities to improve dog's mood.",
    gallery5: "Custom agility course for dog training and exercise.",
    gallery6: "Comfortable green space for play and relaxation.",
    watchVideo: "Watch our promotional video"
  }
};

let currentLanguage = 'ar'; 

function toggleLanguage() {
  currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
  localStorage.setItem('lovingHomesLanguage', currentLanguage);
  applyLanguage();
  updateLanguageButton();
}

function applyLanguage() {
  const lang = translations[currentLanguage];
  const html = document.documentElement;
  
  
  html.setAttribute('dir', currentLanguage === 'ar' ? 'rtl' : 'ltr');
  html.setAttribute('lang', currentLanguage);
  
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (lang[key]) {
      el.textContent = lang[key];
    }
  });
  

  const heroListItems = document.querySelectorAll('.hero-list li');
  if (lang.heroList) {
    lang.heroList.forEach((text, index) => {
      if (heroListItems[index]) {
        heroListItems[index].textContent = text;
      }
    });
  }
  
  
  const facilityItems = document.querySelectorAll('.list li');
  if (lang.facilitiesList) {
    lang.facilitiesList.forEach((text, index) => {
      if (facilityItems[index]) {
        facilityItems[index].textContent = text;
      }
    });
  }
  
  
  const navLinks = document.querySelectorAll('.nav-list a');
const navKeys = ['home', 'about', 'services', 'packages', 'gallery', 'video', 'faq', 'booking', 'contact'];
  navLinks.forEach((link, index) => {
    if (navKeys[index]) {
      link.textContent = lang[navKeys[index]];
    }
  });
  

  const logo = document.querySelector('.logo');
  if (logo) {
    logo.textContent = lang.logo;
  }
  

  const videoBtns = document.querySelectorAll('.video-btn');
  if (videoBtns[0]) videoBtns[0].textContent = lang.play;
  if (videoBtns[1]) videoBtns[1].textContent = lang.pause;
  if (videoBtns[2]) videoBtns[2].textContent = lang.restart;
  
  const seekLabel = document.querySelector('.seek-container label');
  if (seekLabel) seekLabel.textContent = lang.seek;
  

  const ttsBtn = document.getElementById('ttsBtn');
  if (ttsBtn) {
    ttsBtn.textContent = lang.ttsStart;
  }
}

function updateLanguageButton() {
  const langBtn = document.getElementById('langToggle');
  if (langBtn) {
    const lang = translations[currentLanguage];
    langBtn.textContent = currentLanguage === 'ar' ? lang.langEn : lang.langAr;
  }
}


let speechSynthesis = window.speechSynthesis;
let speechUtterance = null;
let isSpeaking = false;

function toggleTextToSpeech() {
  const lang = translations[currentLanguage];
  const ttsBtn = document.getElementById('ttsBtn');
  
  if (isSpeaking) {
    speechSynthesis.cancel();
    isSpeaking = false;
    ttsBtn.textContent = lang.ttsStart;
  } else {
  
    const textToSpeak = [];
    
    
    const main = document.querySelector('main');
    if (main) {
      
      main.querySelectorAll('h1, h2, h3').forEach(el => {
        textToSpeak.push(el.textContent);
      });
      
      main.querySelectorAll('p').forEach(el => {
        if (el.textContent.trim()) {
          textToSpeak.push(el.textContent);
        }
      });
      
      main.querySelectorAll('li').forEach(el => {
        textToSpeak.push(el.textContent);
      });
    }
    
    const fullText = textToSpeak.join('. ');
    
    speechUtterance = new SpeechSynthesisUtterance(fullText);
    speechUtterance.lang = currentLanguage === 'ar' ? 'ar-SA' : 'en-US';
    speechUtterance.rate = 0.9;
    speechUtterance.pitch = 1;
    
    speechUtterance.onend = () => {
      isSpeaking = false;
      ttsBtn.textContent = lang.ttsStart;
    };
    
    speechSynthesis.speak(speechUtterance);
    isSpeaking = true;
    ttsBtn.textContent = lang.ttsStop;
  }
}


document.addEventListener('DOMContentLoaded', () => {
  
  const savedFontSize = localStorage.getItem('lovingHomesFontSize');
  if (savedFontSize) {
    currentFontSize = parseInt(savedFontSize);
    document.documentElement.style.fontSize = currentFontSize + 'px';
  }
  
  
  const savedLanguage = localStorage.getItem('lovingHomesLanguage');
  if (savedLanguage) {
    currentLanguage = savedLanguage;
  }
  
  
  applyLanguage();
  updateLanguageButton();
  
  
  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach(button => {
    button.addEventListener("click", () => {
      const answer = button.nextElementSibling;
      answer.classList.toggle("show");
    });
  });

  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = currentLanguage === 'ar' ? 
        "✅ تم إرسال طلب الحجز بنجاح! سنتواصل معك قريباً." : 
        "✅ Booking request submitted successfully! We will contact you soon.";
      alert(msg);
      bookingForm.reset();
    });
  }


  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = currentLanguage === 'ar' ? 
        "✅ تم إرسال الرسالة بنجاح! سنتواصل معك قريباً." : 
        "✅ Message sent successfully! We will contact you soon.";
      alert(msg);
      contactForm.reset();
    });
  }
});


function initVideoControls() {
  const video = document.getElementById('promoVideo');
  const seekSlider = document.getElementById('videoSeek');
  const seekValue = document.getElementById('seekValue');
  
  if (!video) return;

  video.addEventListener('timeupdate', () => {
    if (video.duration) {
      const percentage = (video.currentTime / video.duration) * 100;
      seekSlider.value = percentage || 0;
      seekValue.textContent = Math.round(percentage) + '%';
    }
  });

  seekSlider.addEventListener('input', () => {
    const seekTo = video.duration * (seekSlider.value / 100);
    video.currentTime = seekTo;
    seekValue.textContent = Math.round(seekSlider.value) + '%';
  });
}

function playVideo() {
  const video = document.getElementById('promoVideo');
  if (video) video.play();
}

function pauseVideo() {
  const video = document.getElementById('promoVideo');
  if (video) video.pause();
}

function restartVideo() {
  const video = document.getElementById('promoVideo');
  if (video) {
    video.currentTime = 0;
    video.play();
  }
}

function seekVideo() {
  const video = document.getElementById('promoVideo');
  const seekSlider = document.getElementById('videoSeek');
  if (video && seekSlider) {
    const seekTo = video.duration * (seekSlider.value / 100);
    video.currentTime = seekTo;
  }
}

document.addEventListener('DOMContentLoaded', initVideoControls);


