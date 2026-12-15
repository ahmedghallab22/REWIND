const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyX-MTIjbh2u4-zcbT240pU1OCuh4S4cXUQ3a01VhhrMZ-UIf1IM3iFFK4AlFX9DkS_/exec";
// ==========================================
// 1. DATA: SIGNALS BANK (Clear & concise)
// ==========================================
const SIGNALS = [
  {
    id: "محاذاه",
    name: "محاذاه",
    img: "محاذاه.png",
    situation:
      "الـ VIPs داخلين الممر دلوقتي ولقيت زمايلك واقفين بشكل عشوائي واحد طالع والتاني راجع؛ بتشاورلهم يقفوا في صف واحد مستقيم فوراً.",
  },
  {
    id: "عايز يغير مكانة",
    name: "عايز يغير مكانة",
    img: "عايز يغير مكانة.png",
    situation:
      "وقفتك جنب العمود حاجبة عنك المسرح وبقية التيم، وفيه ممر تاني مكشوف فاضي؛ بتشاور لليدر عشان تنقل مكانك.",
  },
  {
    id: "اه في مكان",
    name: "اه في مكان",
    img: "اه في مكان.png",
    situation:
      "مجموعة من الحضور مشيوا بدري من الصفوف، وزميلك اللي على الباب مستني إشارة منك عشان يدخل الدفعة اللي بره.",
  },
  {
    id: "تصوير",
    name: "تصوير",
    img: "تصوير.png",
    situation:
      "المصور رافع الكاميرا ناحية ممركم وقت دخول الضيوف وزمايلك واقفين بيهزروا؛ بتنبّههم بإشارة إن التصوير شغال.",
  },
  {
    id: "هدوء",
    name: "هدوء",
    img: "هدوء.png",
    situation:
      "الضيف الرئيسي بيتكلم في المايك وفيه مجموعة في آخر القاعة بيتكلموا ويضحكوا بصوت مسموع؛ بتشاورلهم يلتزموا الصمت فوراً.",
  },
  {
    id: "لا مفيش مكان",
    name: "لا مفيش مكان",
    img: "لا مفيش مكان.png",
    situation:
      "القاعة اتملت على آخرها ومفيش ولا كرسي زيادة؛ بتدي إشارة لزميلك اللي على الباب يوقف الدخول تماماً.",
  },
  {
    id: "تبديل",
    name: "تبديل",
    img: "تبديل.png",
    situation:
      "بقالك ساعتين ماسك زحمة الباب وحاسس بإرهاق شديد؛ بتشاور لزميلك في الممر الهادي ييجي يشيل مكانك شوية.",
  },
  {
    id: "عطشان",
    name: "عطشان",
    img: "عطشان.png",
    situation:
      "حاسس بهبوط وجفاف في صوتك من كتر الكلام على الباب وممنوع تسيب نقطتك؛ بتشاور لصاحبك يجيبلك مية.",
  },
  {
    id: "طوارئ",
    name: "طوارئ",
    img: "طوارئ.png",
    situation:
      "حصلت مشكلة مفاجئة خطيرة قدام صفوف الـ VIP ومش هينفع تتصرف لوحدك؛ بتستدعي الليدر يتدخل حالاً.",
  },
];

// ==========================================
// 2. DATA: DRESS CODE (Silent Recording)
// ==========================================
const DRESS_CODE_SLOTS = [
  {
    key: "tshirt",
    label: "1. التيشيرت",
    correct: "تيشيرت أبيض سادة",
    options: [
      "تيشيرت أبيض سادة",
      "تيشيرت أسود سادة",
      "تيشيرت أبيض عليه طبعات",
      "هودي أبيض",
    ],
  },
  {
    key: "vest",
    label: "2. الفيست",
    correct: "الفيست الأزرق بتاع YLY",
    options: [
      "الفيست الأزرق بتاع YLY",
      "من غير فيست",
      "جاكيت فوق التيشيرت",
    ],
  },
  {
    key: "pants",
    label: "3. البنطلون",
    correct: "بنطلون أسود سادة",
    options: [
      "بنطلون أسود سادة",
      "بنطلون أسود مقطع",
      "جينز أزرق",
      "سويت بانتس / شروال أسود",
    ],
  },
  {
    key: "shoes",
    label: "4. الجزمة",
    correct: "جزمة أو كوتشي أبيض أو أسود سادة",
    options: [
      "جزمة أو كوتشي أبيض أو أسود سادة",
      "كوتشي ألوان فاقعة",
      "شبشب / سليبر",
    ],
  },
  {
    key: "extras",
    label: "5. إضافات",
    correct: "ساعة بس / بدون إضافات",
    options: [
      "ساعة بس / بدون إضافات",
      "كاب",
      "نضارة شمس جوه القاعة",
      "شنطة ضهر على الكتف",
    ],
  },
];

// ==========================================
// 3. DATA: PRE-EVENT WHATSAPP CHATS (4-step branching)
// ==========================================
const PRE_EVENT_CHATS = {
  friend: {
    id: "friend",
    tabTitle: "صاحبك في اللجنة",
    name: "يوسف — تنظيم القاعة",
    sub: "متصل الآن",
    avatar: "ي",
    startNode: "s1",
    nodes: {
      s1: {
        incoming:
          "يا برو أنا لسه نازل من البيت ومش هوصل قبل نص ساعة.. بالله عليك غطّي عليا وماتقولش في جروب تنظيم الإيفنت إني متأخر.",
        choices: [
          {
            text: "تمام ماتقلقش، هقولهم إنك معايا في مشوار تسليم وهتصرف لحد ما تيجي.",
            reply:
              "حبيبي تسلم بجد! طب لو سألوا في الجروب عليا دلوقتي أقولهم إيه؟",
            nextNode: "s2_cover",
            effect: { coveredFriend: true, commsScore: 0, note: "تستّر على تأخير زميله" },
          },
          {
            text: "إيه الاستهتار ده؟ كل مرة تبوّظلنا التجمع بتأخيرك.. اتصرف لوحدك!",
            reply:
              "إيه يا عم الأسلوب ده! حصل لي ظرف في الطريق، مش محتاج محاضرة دلوقتي.",
            nextNode: "s2_harsh",
            effect: { harshFriend: true, commsScore: 0, note: "رد بحدة على زميله قبل التجمع" },
          },
          {
            text: "مقدر ظرفك بس مينفعش أداري التأخير؛ لازم تبلّغ في جروب تنظيم الإيفنت دلوقتي عشان يرتبوا الباب.",
            reply:
              "يا عم هيكبروا الموضوع ويخصمولي تقييم، عديها المرة دي وخلاص!",
            nextNode: "s2_pro",
            effect: { commsScore: 2, note: "رفض التستر ووجّه زميله للشفافية" },
          },
        ],
      },
      s2_pro: {
        choices: [
          {
            text: "بالعكس لما تبلّغ بدري بتحمي الممر وبيحترموا صراحتك، ابعت دلوقتي وأنا هسندك جوه.",
            reply:
              "عندك حق.. طب أكتب إيه في جروب تنظيم الإيفنت دلوقتي عشان الدنيا تمشي من غير لخبطة؟",
            nextNode: "s3",
            effect: { commsScore: 2 },
          },
          {
            text: "بص أنا مش هغطي عليك بس مش هتكلم الأول، الحق ابعت قبل ما ياخدوا التمام.",
            reply:
              "ماشي هبعت.. طب أكتب إيه في جروب تنظيم الإيفنت دلوقتي عشان ميبقاش فيه لخبطة؟",
            nextNode: "s3",
            effect: { commsScore: 1 },
          },
        ],
      },
      s2_harsh: {
        choices: [
          {
            text: "حقك عليا لو اتعصبت، المهم تبلّغ في الجروب دلوقتي عشان نلحق نغطي مكانك.",
            reply:
              "تمام خلاص.. أكتب إيه في جروب تنظيم الإيفنت عشان الدنيا تمشي من غير لخبطة؟",
            nextNode: "s3",
            effect: { commsScore: 1 },
          },
          {
            text: "ده التزام، لما توصل القاعة ابقى كلمهم بنفسك.",
            reply:
              "ماشي، طب أكتب لهم إيه في جروب تنظيم الإيفنت دلوقتي؟",
            nextNode: "s3",
            effect: { commsScore: 0 },
          },
        ],
      },
      s2_cover: {
        choices: [
          {
            text: "قولهم المواصلات بس لو سألوك وأنا مأمّن لك النقطة لحد ما توصل.",
            reply:
              "تمام يا صاحبي، طب أكتب إيه على السريع لو حد منشن لي في جروب تنظيم الإيفنت؟",
            nextNode: "s3",
            effect: { coveredFriend: true, commsScore: 0 },
          },
          {
            text: "بص لو طولت عن ربع ساعة لازم تبلّغهم في الجروب بنفسك فوراً.",
            reply:
              "حاضر، طب أكتب إيه في جروب تنظيم الإيفنت دلوقتي لو اتأخرت؟",
            nextNode: "s3",
            effect: { commsScore: 1 },
          },
        ],
      },
      s3: {
        choices: [
          {
            text: "اكتب وقت وصولك بالظبط واطلب تبديل مؤقت لنقطة الباب أول نص ساعة.",
            reply:
              "بعتّ خلاص في الجروب.. ولحد ما أدخل من الباب، هقف فين أول ما أوصل؟",
            nextNode: "s4",
            effect: { commsScore: 1 },
          },
          {
            text: "اكتب إنك قريب على البوابة وخلاص من غير تفاصيل.",
            reply:
              "تمام بعتّلهم، طب هقف فين أول ما أدخل القاعة؟",
            nextNode: "s4",
            effect: { commsScore: 0 },
          },
        ],
      },
      s4: {
        choices: [
          {
            text: "أول ما توصل استلم ممر الكواليس من زميلك عشان أكون أنا ثابت على الباب.",
            reply: "تمام اتفقنا، 20 دقيقة وأكون قدامك في القاعة!",
            nextNode: null,
            effect: { commsScore: 1 },
          },
          {
            text: "لما تيجي ابقى ادخل في أي صف فاضي قدامك وخلاص.",
            reply: "ماشي، هشوف الدنيا أول ما أوصل.",
            nextNode: null,
            effect: { commsScore: 0 },
          },
        ],
      },
    },
  },
  head: {
    id: "head",
    tabTitle: "جروب تنظيم الإيفنت",
    name: "جروب تنظيم الإيفنت",
    sub: "الليدرز، الفريق، وأنت",
    avatar: "ت",
    startNode: "s1",
    nodes: {
      s1: {
        incoming:
          "صباح الخير يا شباب، عايزين تمام الحضور دلوقتي: مين وصل نقطة التجمع ومين لسه في الطريق؟",
        choices: [
          {
            text: "صباح النور، أنا وصلت نقطة التجمع ومعايا 3 من التيم جاهزين عند البوابة.",
            reply:
              "عاش يا بطل! فيه تعديل عاجل: الـ VIPs هيوصلوا بدري، فريق الباب هيمسك الممر الرئيسي أول ساعة.. تمام؟",
            nextNode: "s2",
            effect: { commsScore: 2, note: "أعطى تمام حضور دقيق في جروب التنظيم" },
          },
          {
            text: "صباح الخير، إحنا بنتجمع بره القاعة دلوقتي.",
            reply:
              "تمام انجزوا، وفيه تعديل عاجل: الـ VIPs هيوصلوا بدري وفريق الباب هيمسك الممر الرئيسي أول ساعة.. جاهزين؟",
            nextNode: "s2",
            effect: { commsScore: 1 },
          },
          {
            text: "كله تمام ومحدش ناقص، داخلين القاعة حالاً.",
            reply:
              "طيب خليكوا مركزين: الـ VIPs هيوصلوا بدري وفريق الباب هيمسك الممر الرئيسي أول ساعة.. ماشي؟",
            nextNode: "s2",
            effect: { commsScore: 0, badDecisions: 1, note: "أعطى تماماً غير دقيق في الجروب" },
          },
        ],
      },
      s2: {
        choices: [
          {
            text: "تمام جداً، استلمت التعديل وهنأمن الممر الرئيسي قبل ما الباب يتفتح.",
            reply:
              "ممتاز، بس محتاجين عدد حقيقي: كل أفراد الممر الرئيسي موجودين دلوقتي ولا فيه حد متأخر؟",
            nextNode: "s3",
            effect: { commsScore: 2, note: "التزم بتعديل الممر الرئيسي فوراً" },
          },
          {
            text: "بس إحنا متفقين على وقفة الصفوف من امبارح، التعديل ده هيعطلنا!",
            reply:
              "الالتزام بخطة اليوم مهم عشان دخول الـ VIPs. المهم دلوقتي: كلكم موجودين ولا فيه حد متأخر؟",
            nextNode: "s3",
            effect: { commsScore: 0, badDecisions: 1, note: "اعترض على تعديل الممر الرئيسي" },
          },
        ],
      },
      s3: {
        choices: [
          {
            text: "بصراحة فيه زميل بلّغ إنه هيتأخر نص ساعة وبيظبط وصوله، وهنغطي نقطته مؤقتاً.",
            reply:
              "وصلت الصورة وهنعمل حسابنا في البديل. قدامنا 10 دقايق على فتح القاعة، جاهزين باللبس والتوزيع؟",
            nextNode: "s4",
            effect: { commsScore: 1 },
          },
          {
            text: "تمام كله تمام ومفيش حد متأخر خالص.",
            reply:
              "تمام على مسؤوليتك. قدامنا 10 دقايق على فتح القاعة، جاهزين باللبس والتوزيع؟",
            nextNode: "s4",
            effect: {
              coveredFriend: true,
              badDecisions: 1,
              commsScore: 0,
              note: "أخفى تأخير زميله عن جروب تنظيم الإيفنت",
            },
          },
        ],
      },
      s4: {
        choices: [
          {
            text: "جاهزين 100%، الموبايلات هتتقفل أول ما ندخل وهنشتغل بخط النظر.",
            reply: "عاش يا شباب، بالتوفيق في اليوم!",
            nextNode: null,
            effect: { commsScore: 1 },
          },
          {
            text: "لسه بنرتب الشنط وهندخل على مهلكو.",
            reply: "انجزوا بسرعة، الضيوف على البوابة!",
            nextNode: null,
            effect: { commsScore: 0 },
          },
        ],
      },
    },
  },
};

// ==========================================
// 4. DATA: 4 FIELD HOURS (Concise, diverse, intuitive)
// ==========================================
const FIELD_HOURS = [
  {
    id: 0,
    time: "10:15 AM",
    title: "تجهيز القاعة والكواليس",
    unlockIds: ["محاذاه", "عايز يغير مكانة", "اه في مكان"],
    rescuePrompt:
      "الباب هيتفتح بعد ثواني وزمايلك واقفين بشكل عشوائي قدام الممر الأوسط.. افتح 👁️ خط النظر وابعت الإشارة الصح!",
    requiredSignal: "محاذاه",
    scenario: {
      badge: "موقف ميداني — 10:15 AM",
      intro:
        "في الكواليس قبل دخول الجمهور، زميلين اتشدوا مع بعض على مكان الوقفة وواحد هدد إنه يسيب القاعة.",
      step1Choices: [
        {
          text: "تفصل بينهم بهدوء وتفكّرهم إن الإيفينت أهم من الخلاف الشخصي، وتوزع كل واحد في ممر بعيد عن التاني.",
          outcome: "الموضوع هدي فوراً وكل واحد التزم بنقطته قبل ما القاعة تتفتح.",
          score: 3,
          bad: 0,
          note: "فصل الخلاف الشخصي عن الشغل ورتّب الكواليس",
          step2Prompt: "واحد منهم لسه مضايق وخايف يحتك بزميله وقت الزحمة:",
          step2Choices: [
            {
              text: "تبدّل نقطته مع زميل تاني وتعرّف الليدر بالتبديل الجديد.",
              finalOutcome: "القرار ضمن هدوء التيم طول اليوم.",
              score: 3,
              bad: 0,
            },
            {
              text: "تسيبهم قريبين من بعض وتطلب منهم يتحملوا.",
              finalOutcome: "فضل التوتر باين على وشهم عند المدخل.",
              score: 1,
              bad: 1,
            },
          ],
        },
        {
          text: "تنحاز لصاحبك وتطلب من الزميل التاني يعتذر قدام الكل.",
          outcome: "الزميل التاني زعل وساب نقطته فعلاً وبقى الممر فاضي!",
          score: 0,
          bad: 1,
          note: "انحاز لصديقه في خلاف الكواليس",
          step2Prompt: "الضيوف على الأبواب والممر فاضي:",
          step2Choices: [
            {
              text: "تعتذر للزميل وتستدعي الليدر يملأ النقطة بسرعة.",
              finalOutcome: "اتلحقت في آخر لحظة بعد ضغط أعصاب.",
              score: 2,
              bad: 0,
            },
            {
              text: "تسيب الممر فاضي وتقول هما هيصفوا لبعض.",
              finalOutcome: "أول دفعة دخلت من غير منظم يوجّهها.",
              score: 0,
              bad: 1,
            },
          ],
        },
        {
          text: "تقولهم حلّوا مشاكلكم بعيد عني وتكمل ترتيب الكراسي.",
          outcome: "صوتهم عليّ أكتر عند المدخل ولفت انتباه الحضور.",
          score: 0,
          bad: 1,
          note: "تجاهل خلافاً داخل الكواليس",
          step2Prompt: "الأصوات بدأت تطلع بره الكواليس:",
          step2Choices: [
            {
              text: "تتدخل وتفصلهم وتثبّت الأدوار مع الليدر.",
              finalOutcome: "اتلحقت قبل وصول الضيوف بدقيقة.",
              score: 2,
              bad: 0,
            },
            {
              text: "تفضل بعيد عنهم لحد ما الليدر يشوفهم.",
              finalOutcome: "بدأ اليوم بصورة متوترة قدام القاعة.",
              score: 0,
              bad: 1,
            },
          ],
        },
      ],
    },
  },
  {
    id: 1,
    time: "11:40 AM",
    title: "دخول الـ VIPs والكاميرات",
    unlockIds: ["تصوير", "هدوء", "لا مفيش مكان"],
    rescuePrompt:
      "الضيف الرئيسي بدأ كلمته وفيه شلة في آخر القاعة بيتكلموا ويضحكوا.. افتح 👁️ خط النظر وابعت الإشارة الصح!",
    requiredSignal: "هدوء",
    scenario: {
      badge: "موقف ميداني — 11:40 AM",
      intro:
        "ضيف VIP وصل متأخر وملقاش كرسي فاضي في الصف الأول، وابتدى يعلي صوته قدام الكاميرات.",
      step1Choices: [
        {
          text: "تسمعه بابتسامة وتاخده خطوة بعيد عن الكاميرات وتقوله: «ثواني يا فندم وهوفر لحضرتك مكان مناسب حالاً».",
          outcome: "اسلوبك الراقي امتص غضبه ومشي معاك بهدوء.",
          score: 3,
          bad: 0,
          note: "احتوى ضيف VIP غاضب بإتيكيت واحترافية",
          step2Prompt: "الصف الأول مكتمل لكن فيه كرسي احتياطي قريب من المنصة:",
          step2Choices: [
            {
              text: "تشاور لزميلك يجهز الكرسي البديل وتوصل الضيف لمكانه بشياكة.",
              finalOutcome: "الضيف شكر YLY والكاميرات سجلت مشهد منظم جداً.",
              score: 3,
              bad: 0,
            },
            {
              text: "تقوّم شاب من الجمهور قدام الضيف عشان تقعده مكانه.",
              finalOutcome: "الضيف قعد لكن الحضور اتضايقوا من الأسلوب.",
              score: 1,
              bad: 1,
            },
          ],
        },
        {
          text: "ترد بحدة: «حضرتك جاي متأخر والصف الأول اتقفل، دي مش غلطتنا!»",
          outcome: "الضيف انفعل قدام الكاميرات والمشادة ظهرت في البث المباشر!",
          score: 0,
          bad: 2,
          vipAngry: true,
          note: "دخل في مشادة عصبية مع ضيف VIP أمام الكاميرات",
          step2Prompt: "الكاميرات لسه عليكم والضيف ناوي يمشي:",
          step2Choices: [
            {
              text: "تهدي وتعتذر فوراً وتنادي الليدر يرضّيه.",
              finalOutcome: "الضيف فضل بس اللقطة كانت اتسجلت خلاص.",
              score: 1,
              bad: 0,
            },
            {
              text: "تتمسك بكلامك وتقوله مفيش كراسي تاني.",
              finalOutcome: "الضيف خرج من القاعة غاضباً!",
              score: 0,
              bad: 2,
              vipAngry: true,
            },
          ],
        },
        {
          text: "تقوله «استنى هنا هسأل الليدر» وتسيبه واقف في الممر لوحده.",
          outcome: "وقفته لوحده وسط الكاميرات خلته يتعصب أكتر.",
          score: 1,
          bad: 1,
          note: "ترك ضيف VIP منتظراً في الممر",
          step2Prompt: "رجعتله بعد دقيقتين ولسه متضايق:",
          step2Choices: [
            {
              text: "تعتذر وتوصله بنفسك لأقرب كرسي احتياطي مع الليدر.",
              finalOutcome: "قعد في مكانه لكن التوتر بان شوية.",
              score: 2,
              bad: 0,
            },
            {
              text: "تشاورله من بعيد على كرسي في آخر القاعة.",
              finalOutcome: "رفض يقعد وفضل واقف معترض.",
              score: 0,
              bad: 1,
            },
          ],
        },
      ],
    },
  },
  {
    id: 2,
    time: "01:10 PM",
    title: "ذروة الضغط والتعب",
    unlockIds: ["تبديل", "عطشان"],
    rescuePrompt:
      "فصلت تماماً بعد ساعتين على زحمة الباب ولمحت زميلك جوه في ممر هادي.. افتح 👁️ خط النظر وابعت الإشارة الصح!",
    requiredSignal: "تبديل",
    scenario: {
      badge: "موقف ميداني — 01:10 PM",
      intro:
        "زميلك اللي ماسك الباب تعب ومش قادر يكمل، وفي نفس الوقت تاسك تسليم الشهادات اتأخر 10 دقايق عن ميعاده!",
      step1Choices: [
        {
          text: "تغطي الباب مكانه مؤقتاً وتبلغ الليدر يبعت بديل ويسرّع تسليم الشهادات.",
          outcome: "البوابة فضلت منظمة والشهادات اتحركت فوراً.",
          score: 3,
          bad: 0,
          note: "بادر بدعم زميله المرهق وأبلغ بتأخير الشهادات",
          step2Prompt: "الشهادات وصلت ومحتاجة فرز سريع قبل الختام:",
          step2Choices: [
            {
              text: "تتعاون مع زميل فاضي يفرز الأسماء وانت تحكم دخول الدفعة اللي بره.",
              finalOutcome: "الشهادات اتسلمت في وقتها بروح فريق ممتازة.",
              score: 3,
              bad: 0,
            },
            {
              text: "تسيب الباب مفتوح وتدخل تفرز الشهادات لوحدك.",
              finalOutcome: "البوابة اتزحمت شوية بس الشهادات خلصت.",
              score: 1,
              bad: 1,
            },
          ],
        },
        {
          text: "تتحرك تدور على الشهادات من غير ما تأمّن الباب أو تبلغ حد.",
          outcome: "ناس دخلت الممر الأوسط فجأة والدنيا اتلخبطت عند البوابة.",
          score: 0,
          bad: 1,
          note: "تحرك للبحث عن الشهادات وترك الباب دون تغطية",
          step2Prompt: "الزحمة كبرت في الممر والليدر بيسأل إيه اللي حصل:",
          step2Choices: [
            {
              text: "ترجع تمسك الباب فوراً وتوضّح الموقف بصراحة.",
              finalOutcome: "اتلمت البوابة قبل ما الصفوف تبوظ.",
              score: 2,
              bad: 0,
            },
            {
              text: "تلوم زميلك إنه هو اللي مشي من غير استئذان.",
              finalOutcome: "حصل شد وجذب بينكم قدام الناس.",
              score: 0,
              bad: 1,
            },
          ],
        },
        {
          text: "ترفض تساعد وتقول: «الشهادات مش مسؤوليتي، أنا عليا ممر بس».",
          outcome: "الضغط زاد والتاسك اتعطل قدام المنصة.",
          score: 0,
          bad: 1,
          note: "امتنع عن المبادرة وقت الضغط",
          step2Prompt: "الليدر لاحظ التأخير وطلب تحرك سريع:",
          step2Choices: [
            {
              text: "تشارك فوراً في الترتيب وتبدّل مع زميلك.",
              finalOutcome: "اتلحقت الشهادات قبل الختام بدقايق.",
              score: 2,
              bad: 0,
            },
            {
              text: "تفضل واقف متفرج لحد ما غيرك يتحرك.",
              finalOutcome: "اتأخر الختام وسط استياء التيم.",
              score: 0,
              bad: 1,
            },
          ],
        },
      ],
    },
  },
  {
    id: 3,
    time: "02:30 PM",
    title: "ذروة الأزمة والحسم",
    unlockIds: ["طوارئ"],
    rescuePrompt:
      "حصلت مشكلة كبيرة فجأة قدام صفوف الـ VIP ومحتاجين الليدر حالاً.. افتح 👁️ خط النظر وابعت الإشارة الصح!",
    requiredSignal: "طوارئ",
    scenario: {
      badge: "موقف ميداني — 02:30 PM",
      intro:
        "في الكلمة الختامية، ستاند إضاءة قريب من صفوف الـ VIP اتهز وسلك المايك الاحتياطي اتفصل!",
      step1Choices: [
        {
          text: "تمنع الحركة العشوائية في الممر وتبلّغ الليدر والتكنيكال بصمت وهدوء بدون أي شوشرة.",
          outcome: "المتحدث ماحسش بأي ارتباك والتكنيكال اتحرك فوراً.",
          score: 3,
          bad: 0,
          note: "أدار أزمة المسرح بهدوء وتواصل صامت",
          step2Prompt: "الضيوف في الصف الأول بدأوا يبصوا بقلق على الستاند:",
          step2Choices: [
            {
              text: "تطمنهم بإشارة هادية وتفتح مسافة أمان لحد ما السلك يتثبت.",
              finalOutcome: "الأزمة انتهت في ثواني من غير ما البث يتأثر.",
              score: 3,
              bad: 0,
            },
            {
              text: "تنادي بصوت عالي على فريق الصوت ييجي يجري.",
              finalOutcome: "الصوت العالي شتت الضيف لحظة قدام الكاميرات.",
              score: 1,
              bad: 1,
            },
          ],
        },
        {
          text: "تمد إيدك تصلّح الستاند والسلك بنفسك قدام الضيوف من غير متخصص.",
          outcome: "الستاند مال أكتر وكان قريب يقع قدام الـ VIPs!",
          score: 0,
          bad: 2,
          note: "تصرّف فردياً في أزمة فنية خطيرة",
          step2Prompt: "الكلمة وقفت لحظة بسبب الحركة قدام المسرح:",
          step2Choices: [
            {
              text: "تبعد إيدك وتستدعي الليدر والتكنيكال بإشارة صامتة فوراً.",
              finalOutcome: "التكنيكال لحق الموقف قبل ما يكبر.",
              score: 1,
              bad: 0,
            },
            {
              text: "تكمل محاولة فك وتركيب السلك بنفسك.",
              finalOutcome: "الإضاءة فصلت ثواني في الصف الأول!",
              score: 0,
              bad: 2,
            },
          ],
        },
        {
          text: "تستنى ساكت لحد ما حد من الصفوف ياخد باله ويتكلم.",
          outcome: "الستاند فضل يتهز وزاد قلق الضيوف في الصف الأول.",
          score: 0,
          bad: 1,
          note: "تأخر في الاستجابة لأزمة المسرح",
          step2Prompt: "الليدر لاحظ الستاند وبيشاورلك تتحرك:",
          step2Choices: [
            {
              text: "تأمن الممر وتبعد الحضور خطوة للخلف وتطلب التكنيكال.",
              finalOutcome: "تم تأمين الصفوف في الوقت المناسب.",
              score: 2,
              bad: 0,
            },
            {
              text: "تفضل واقف مكانك من غير ما تأمّن الممر.",
              finalOutcome: "حصل هرج في آخر دقايق الإيفينت.",
              score: 0,
              bad: 1,
            },
          ],
        },
      ],
    },
  },
];

// ==========================================
// 5. STATE MANAGEMENT
// ==========================================
const state = {
  fullName: "",
  attemptCode: "",
  attemptNumber: 1,
  stability: 0,
  phase: "splash", // splash | briefing | dresscode | comms | field | final
  dressSelections: {},
  dressCodeStatus: "التزام كامل",
  dressCodeViolations: [],
  comms: {
    activeTab: "friend",
    chats: {
      friend: { step: 1, messages: [], completed: false, pendingChoice: null },
      head: { step: 1, messages: [], completed: false, pendingChoice: null },
    },
  },
  unlockedSignals: [], // array of signal ids
  usedDistractorIds: [],
  hourUsedDistractors: [],
  globalQuizCount: 0,
  signalFirstTryScore: 0,
  signalErrors: 0,
  currentHourIdx: 0,
  currentStepIdx: 0, // 0 = quiz, 1 = branching scenario, 2 = send signal & rewind
  quizQueue: [],
  quizIdx: 0,
  currentQuestion: null,
  hadErrorOnCurrentSignal: false,
  scenarioStep: 1,
  scenarioOutcomeText: "",
  selectedRescueSignal: null,
  flags: {
    coveredFriend: false,
    harshFriend: false,
    vipAngry: false,
    commsScore: 0, // max 12 (6 friend + 6 head)
    fieldScore: 0, // max 24 (6 per hour)
    badDecisions: 0,
    decisionNotes: [],
  },
  ending: null,
};

// ==========================================
// 6. DOM REFERENCES
// ==========================================
const dom = {
  livePill: document.getElementById("livePill"),
  liveText: document.getElementById("liveText"),
  hudTime: document.getElementById("hudTime"),
  hudStabilityText: document.getElementById("hudStabilityText"),
  hudStabilityBar: document.getElementById("hudStabilityBar"),
  hudCode: document.getElementById("hudCode"),

  screenSplash: document.getElementById("screenSplash"),
  screenStage: document.getElementById("screenStage"),
  screenFinal: document.getElementById("screenFinal"),

  startForm: document.getElementById("startForm"),
  fullNameInput: document.getElementById("fullNameInput"),
  nameError: document.getElementById("nameError"),
  localAttemptHint: document.getElementById("localAttemptHint"),

  timelineStrip: document.getElementById("timelineStrip"),
  stageMount: document.getElementById("stageMount"),

  floatingControlBtn: document.getElementById("floatingControlBtn"),
  fabIcon: document.getElementById("fabIcon"),
  fabLabel: document.getElementById("fabLabel"),
  fabBadge: document.getElementById("fabBadge"),

  sightDrawerBackdrop: document.getElementById("sightDrawerBackdrop"),
  closeSightDrawerBtn: document.getElementById("closeSightDrawerBtn"),
  sightDrawerSub: document.getElementById("sightDrawerSub"),
  sightSelectHint: document.getElementById("sightSelectHint"),
  sightGrid: document.getElementById("sightGrid"),

  toastBanner: document.getElementById("toastBanner"),
  transitionOverlay: document.getElementById("transitionOverlay"),
  transitionIcon: document.getElementById("transitionIcon"),
  transitionClock: document.getElementById("transitionClock"),
  transitionTitle: document.getElementById("transitionTitle"),
  transitionDesc: document.getElementById("transitionDesc"),

  breakingNewsOverlay: document.getElementById("breakingNewsOverlay"),
  breakingSkipBtn: document.getElementById("breakingSkipBtn"),
  breakingFullName: document.getElementById("breakingFullName"),
  breakingAttemptCode: document.getElementById("breakingAttemptCode"),

  cinematicIntroOverlay: document.getElementById("cinematicIntroOverlay"),
  cinematicSkipBtn: document.getElementById("cinematicSkipBtn"),
  cineFlashLayer: document.getElementById("cineFlashLayer"),
  cineTrackingBars: document.getElementById("cineTrackingBars"),
  cineAct1: document.getElementById("cineAct1"),
  cineLogoWrap: document.getElementById("cineLogoWrap"),
  cineTermLine1: document.getElementById("cineTermLine1"),
  cineTermLine2: document.getElementById("cineTermLine2"),
  cineFullName: document.getElementById("cineFullName"),
  cineAttemptCode: document.getElementById("cineAttemptCode"),
  cineAct23: document.getElementById("cineAct23"),
  cinePhasePill: document.getElementById("cinePhasePill"),
  cineClock: document.getElementById("cineClock"),
  cineTeaserSlot: document.getElementById("cineTeaserSlot"),
  cineTeaserCard: document.getElementById("cineTeaserCard"),
  cineTeaserTime: document.getElementById("cineTeaserTime"),
  cineTeaserText: document.getElementById("cineTeaserText"),
  cineLockPanel: document.getElementById("cineLockPanel"),
  cineLockMessage: document.getElementById("cineLockMessage"),

  sheetSyncStatus: document.getElementById("sheetSyncStatus"),
  newspaperCard: document.getElementById("newspaperCard"),
  paperDateText: document.getElementById("paperDateText"),
  paperName: document.getElementById("paperName"),
  paperCode: document.getElementById("paperCode"),
  paperAttempt: document.getElementById("paperAttempt"),
  paperEndingTag: document.getElementById("paperEndingTag"),
  paperHeadline: document.getElementById("paperHeadline"),
  paperLead: document.getElementById("paperLead"),
  paperDressStatus: document.getElementById("paperDressStatus"),
  paperDressViolations: document.getElementById("paperDressViolations"),
  paperSignalScore: document.getElementById("paperSignalScore"),
  paperSignalErrors: document.getElementById("paperSignalErrors"),
  paperStability: document.getElementById("paperStability"),
  paperBroadcastBadge: document.getElementById("paperBroadcastBadge"),
  paperDecisions: document.getElementById("paperDecisions"),
  downloadPngBtn: document.getElementById("downloadPngBtn"),
  replayBtn: document.getElementById("replayBtn"),
};

// ==========================================
// 7. HELPERS
// ==========================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeName(name) {
  return String(name || "").trim().replace(/\s+/g, " ");
}

function generateAttemptCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `RWD-${suffix}`;
}

function getLocalAttemptsMap() {
  try {
    return JSON.parse(localStorage.getItem("yly_rewind_attempts") || "{}");
  } catch {
    return {};
  }
}

function incrementLocalAttempt(name) {
  const key = normalizeName(name);
  const map = getLocalAttemptsMap();
  const next = (map[key] || 0) + 1;
  map[key] = next;
  try {
    localStorage.setItem("yly_rewind_attempts", JSON.stringify(map));
  } catch {
    // ignore storage quota issues
  }
  return next;
}

let toastTimer = null;
function showToast(msg, isError = false) {
  dom.toastBanner.textContent = msg;
  dom.toastBanner.classList.toggle("is-error", isError);
  dom.toastBanner.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    dom.toastBanner.classList.add("hidden");
  }, 2600);
}

function showTransition(icon, title, desc, duration = 1700) {
  return new Promise((resolve) => {
    dom.transitionClock.classList.add("hidden");
    dom.transitionIcon.classList.remove("hidden");
    dom.transitionIcon.textContent = icon;
    dom.transitionTitle.textContent = title;
    dom.transitionDesc.textContent = desc;
    dom.transitionOverlay.classList.remove("hidden");
    setTimeout(() => {
      dom.transitionOverlay.classList.add("hidden");
      resolve();
    }, duration);
  });
}

function parseClockMinutes(timeStr) {
  const match = String(timeStr || "").trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 8 * 60 + 30;
  let h = Number(match[1]);
  const m = Number(match[2]);
  const period = match[3].toUpperCase();
  if (period === "AM") {
    if (h === 12) h = 0;
  } else {
    if (h !== 12) h += 12;
  }
  return h * 60 + m;
}

function pulseHudTime() {
  dom.hudTime.classList.remove("is-time-pulse");
  void dom.hudTime.offsetWidth;
  dom.hudTime.classList.add("is-time-pulse");
}

function playClockAdvanceTransition(fromTimeStr, toTimeStr, title, desc, duration = 1600) {
  const startMin = parseClockMinutes(fromTimeStr);
  const endMin = parseClockMinutes(toTimeStr);

  dom.transitionIcon.textContent = "⏩";
  dom.transitionClock.textContent = fromTimeStr;
  dom.transitionClock.classList.remove("hidden");
  dom.transitionTitle.textContent = title;
  dom.transitionDesc.textContent = desc;
  dom.transitionOverlay.classList.remove("hidden");

  // Lightweight Web Audio ticking + time whoosh
  let tickAudioCtx = null;
  const tickSources = new Set();
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
      tickAudioCtx = new AudioCtx();
      if (tickAudioCtx.state === "suspended") {
        tickAudioCtx.resume().catch(() => {});
      }
      const now = tickAudioCtx.currentTime;
      const master = tickAudioCtx.createGain();
      master.gain.value = 0.16;
      master.connect(tickAudioCtx.destination);

      // Clock ticks every 125ms
      const tickCount = Math.floor((duration - 200) / 125);
      for (let i = 0; i < tickCount; i++) {
        const t = now + i * 0.125;
        const osc = tickAudioCtx.createOscillator();
        const g = tickAudioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(i % 2 === 0 ? 1150 : 920, t);
        g.gain.setValueAtTime(0.08, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.032);
        osc.connect(g);
        g.connect(master);
        tickSources.add(osc);
        osc.start(t);
        osc.stop(t + 0.038);
      }

      // Subtle forward time-whoosh sweep
      const sweep = tickAudioCtx.createOscillator();
      const sFilter = tickAudioCtx.createBiquadFilter();
      const sGain = tickAudioCtx.createGain();
      sweep.type = "triangle";
      sweep.frequency.setValueAtTime(220, now);
      sweep.frequency.exponentialRampToValueAtTime(660, now + duration / 1000);
      sFilter.type = "lowpass";
      sFilter.frequency.value = 950;
      sGain.gain.setValueAtTime(0.001, now);
      sGain.gain.linearRampToValueAtTime(0.07, now + 0.25);
      sGain.gain.exponentialRampToValueAtTime(0.001, now + duration / 1000);
      sweep.connect(sFilter);
      sFilter.connect(sGain);
      sGain.connect(master);
      tickSources.add(sweep);
      sweep.start(now);
      sweep.stop(now + duration / 1000 + 0.02);
    }
  } catch {
    // Silent fallback
  }

  return new Promise((resolve) => {
    const startTs = performance.now();
    let rafId = null;

    function tick(now) {
      const p = Math.min(1, (now - startTs) / duration);
      // Ease out cubic for snappy deceleration onto target hour
      const eased = 1 - Math.pow(1 - p, 3);
      const currMin = startMin + (endMin - startMin) * eased;
      dom.transitionClock.textContent = formatClockMinutes(currMin);

      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        dom.transitionClock.textContent = toTimeStr;
      }
    }

    rafId = requestAnimationFrame(tick);

    setTimeout(() => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      dom.transitionOverlay.classList.add("hidden");
      dom.transitionClock.classList.add("hidden");
      updateHUD({ time: toTimeStr });
      pulseHudTime();
      try {
        if (tickAudioCtx && tickAudioCtx.state !== "closed") {
          tickAudioCtx.close().catch(() => {});
        }
      } catch {
        // ignore
      }
      resolve();
    }, duration);
  });
}

// ==========================================
// 7A. BREAKING NEWS COLLAPSE INTRO (3.5s)
// ==========================================
let pendingBreakingAudio = null;

function createBreakingNewsAudioEngine() {
  const noop = { playAlarm() {}, stopAll() {} };
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return noop;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.22;
    masterGain.connect(ctx.destination);
    const activeSources = new Set();
    let stopped = false;

    function track(node) {
      activeSources.add(node);
      node.onended = () => activeSources.delete(node);
    }

    return {
      playAlarm() {
        if (stopped) return;
        try {
          const now = ctx.currentTime;
          // Urgent newsroom synth pulses (4 rapid broadcast beeps)
          const beepTimes = [0.02, 0.42, 0.82, 1.45, 1.85, 2.45];
          beepTimes.forEach((offset, idx) => {
            const t = now + offset;
            const osc = ctx.createOscillator();
            const g = ctx.createGain();
            osc.type = idx % 2 === 0 ? "square" : "sawtooth";
            osc.frequency.setValueAtTime(idx % 2 === 0 ? 740 : 580, t);

            const filter = ctx.createBiquadFilter();
            filter.type = "lowpass";
            filter.frequency.value = 1400;

            g.gain.setValueAtTime(0.001, t);
            g.gain.linearRampToValueAtTime(0.11, t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);

            osc.connect(filter);
            filter.connect(g);
            g.connect(masterGain);
            track(osc);
            osc.start(t);
            osc.stop(t + 0.24);
          });

          // Low broadcast tension bed
          const bass = ctx.createOscillator();
          const bGain = ctx.createGain();
          bass.type = "triangle";
          bass.frequency.setValueAtTime(110, now);
          bass.frequency.linearRampToValueAtTime(75, now + 3.1);
          bGain.gain.setValueAtTime(0.001, now);
          bGain.gain.linearRampToValueAtTime(0.12, now + 0.15);
          bGain.gain.exponentialRampToValueAtTime(0.001, now + 3.2);
          bass.connect(bGain);
          bGain.connect(masterGain);
          track(bass);
          bass.start(now);
          bass.stop(now + 3.25);
        } catch {
          // Silent fallback
        }
      },
      stopAll() {
        if (stopped) return;
        stopped = true;
        try {
          masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        } catch {
          // ignore
        }
        activeSources.forEach((src) => {
          try { src.stop(); } catch {}
          try { src.disconnect(); } catch {}
        });
        activeSources.clear();
        try {
          if (ctx.state !== "closed") ctx.close().catch(() => {});
        } catch {}
      },
    };
  } catch {
    return noop;
  }
}

function playBreakingNewsCollapse(fullName, attemptCode) {
  const audio = pendingBreakingAudio || createBreakingNewsAudioEngine();
  pendingBreakingAudio = null;

  dom.breakingFullName.textContent = fullName;
  dom.breakingAttemptCode.textContent = attemptCode;
  dom.breakingNewsOverlay.classList.remove("hidden", "is-fading-out");

  return new Promise((resolve) => {
    const timers = [];
    let settled = false;

    function cleanupAndResolve() {
      if (settled) return;
      settled = true;
      timers.forEach((id) => clearTimeout(id));
      dom.breakingSkipBtn.removeEventListener("click", onSkip);
      audio.stopAll();
      dom.breakingNewsOverlay.classList.add("hidden");
      dom.breakingNewsOverlay.classList.remove("is-fading-out");
      resolve();
    }

    function onSkip() {
      cleanupAndResolve();
    }

    dom.breakingSkipBtn.addEventListener("click", onSkip);
    audio.playAlarm();

    timers.push(
      setTimeout(() => {
        if (!settled) dom.breakingNewsOverlay.classList.add("is-fading-out");
      }, 3220)
    );
    timers.push(setTimeout(cleanupAndResolve, 3500));
  });
}

// ==========================================
// 7B. CINEMATIC REWIND INTRO & WEB AUDIO
// ==========================================
const INTRO_TEASERS = [
  { threshold: 0.12, time: "02:30 PM", text: "ستاند الإضاءة... صفوف الـ VIP في خطر!" },
  { threshold: 0.34, time: "01:10 PM", text: "ضغط الباب... تاسك الشهادات متأخر!" },
  { threshold: 0.56, time: "11:40 AM", text: "الكاميرات شغالة... ضيف VIP غاضب!" },
  { threshold: 0.78, time: "10:15 AM", text: "خلاف في الكواليس قبل فتح الباب!" },
];

const CLOCK_KEYFRAMES = [
  { p: 0.0, min: 17 * 60 },      // 05:00 PM
  { p: 0.12, min: 14 * 60 + 30 }, // 02:30 PM
  { p: 0.34, min: 13 * 60 + 10 }, // 01:10 PM
  { p: 0.56, min: 11 * 60 + 40 }, // 11:40 AM
  { p: 0.78, min: 10 * 60 + 15 }, // 10:15 AM
  { p: 1.0, min: 8 * 60 + 30 },   // 08:30 AM
];

let pendingRewindAudio = null;

function createRewindAudioEngine() {
  const noop = {
    playAct1() {},
    playAct2Sweep() {},
    playTeaserClick() {},
    playAct3Chime() {},
    stopAll() {},
  };

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return noop;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.25;
    masterGain.connect(ctx.destination);

    const activeSources = new Set();
    let stopped = false;

    function trackSource(src) {
      activeSources.add(src);
      src.onended = () => activeSources.delete(src);
    }

    return {
      playAct1() {
        if (stopped) return;
        try {
          const now = ctx.currentTime;

          // Short white-noise static burst
          const dur = 0.28;
          const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < data.length; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
          }
          const noise = ctx.createBufferSource();
          noise.buffer = buf;

          const filter = ctx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.value = 1150;
          filter.Q.value = 1.2;

          const nGain = ctx.createGain();
          nGain.gain.setValueAtTime(0.16, now);
          nGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

          noise.connect(filter);
          filter.connect(nGain);
          nGain.connect(masterGain);
          trackSource(noise);
          noise.start(now);
          noise.stop(now + dur);

          // Low system collapse alert tone
          const osc = ctx.createOscillator();
          const oGain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(165, now);
          osc.frequency.exponentialRampToValueAtTime(82, now + 0.55);

          oGain.gain.setValueAtTime(0.001, now);
          oGain.gain.linearRampToValueAtTime(0.14, now + 0.04);
          oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

          osc.connect(oGain);
          oGain.connect(masterGain);
          trackSource(osc);
          osc.start(now);
          osc.stop(now + 0.6);
        } catch {
          // Silent fallback
        }
      },

      playAct2Sweep() {
        if (stopped) return;
        try {
          const now = ctx.currentTime;
          const dur = 2.9;

          const osc = ctx.createOscillator();
          osc.type = "sawtooth";
          osc.frequency.setValueAtTime(220, now);
          osc.frequency.exponentialRampToValueAtTime(520, now + 1.4);
          osc.frequency.exponentialRampToValueAtTime(290, now + dur);

          // Subtle LFO whirring modulation
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.value = 13;
          lfoGain.gain.value = 26;
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);

          const filter = ctx.createBiquadFilter();
          filter.type = "bandpass";
          filter.frequency.setValueAtTime(420, now);
          filter.frequency.linearRampToValueAtTime(1100, now + 1.4);
          filter.frequency.linearRampToValueAtTime(480, now + dur);
          filter.Q.value = 2.4;

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.075, now + 0.18);
          gain.gain.setValueAtTime(0.07, now + dur - 0.35);
          gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

          osc.connect(filter);
          filter.connect(gain);
          gain.connect(masterGain);

          trackSource(osc);
          trackSource(lfo);
          osc.start(now);
          lfo.start(now);
          osc.stop(now + dur);
          lfo.stop(now + dur);
        } catch {
          // Silent fallback
        }
      },

      playTeaserClick() {
        if (stopped) return;
        try {
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(880, now);
          osc.frequency.exponentialRampToValueAtTime(360, now + 0.045);

          gain.gain.setValueAtTime(0.11, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

          osc.connect(gain);
          gain.connect(masterGain);
          trackSource(osc);
          osc.start(now);
          osc.stop(now + 0.055);
        } catch {
          // Silent fallback
        }
      },

      playAct3Chime() {
        if (stopped) return;
        try {
          const now = ctx.currentTime;
          const notes = [523.25, 659.25, 1046.5];
          notes.forEach((freq, i) => {
            const t = now + i * 0.075;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, t);

            gain.gain.setValueAtTime(0.001, t);
            gain.gain.linearRampToValueAtTime(0.11, t + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.62);

            osc.connect(gain);
            gain.connect(masterGain);
            trackSource(osc);
            osc.start(t);
            osc.stop(t + 0.65);
          });
        } catch {
          // Silent fallback
        }
      },

      stopAll() {
        if (stopped) return;
        stopped = true;
        try {
          masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        } catch {
          // ignore
        }
        activeSources.forEach((src) => {
          try {
            src.stop();
          } catch {
            // ignore already-stopped
          }
          try {
            src.disconnect();
          } catch {
            // ignore
          }
        });
        activeSources.clear();
        try {
          if (ctx.state !== "closed") {
            ctx.close().catch(() => {});
          }
        } catch {
          // ignore
        }
      },
    };
  } catch {
    return noop;
  }
}

function formatClockMinutes(totalMinutes) {
  const rounded = Math.round(totalMinutes);
  const h24 = Math.floor(rounded / 60);
  const m = rounded % 60;
  const period = h24 >= 12 ? "PM" : "AM";
  let h12 = h24 % 12;
  if (h12 === 0) h12 = 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
}

function interpolateClockMinutes(p) {
  if (p <= 0) return CLOCK_KEYFRAMES[0].min;
  if (p >= 1) return CLOCK_KEYFRAMES[CLOCK_KEYFRAMES.length - 1].min;
  for (let i = 0; i < CLOCK_KEYFRAMES.length - 1; i++) {
    const a = CLOCK_KEYFRAMES[i];
    const b = CLOCK_KEYFRAMES[i + 1];
    if (p >= a.p && p <= b.p) {
      const localP = (p - a.p) / (b.p - a.p);
      return a.min + (b.min - a.min) * localP;
    }
  }
  return 8 * 60 + 30;
}

function resetCinematicIntroDOM(fullName = "", attemptCode = "") {
  const firstName = normalizeName(fullName).split(" ")[0] || fullName;

  dom.cinematicIntroOverlay.classList.remove("is-fading-out");
  dom.cineFlashLayer.classList.remove("is-flashing");
  dom.cineTrackingBars.classList.remove("is-active");

  dom.cineAct1.classList.add("is-visible");
  dom.cineAct23.classList.remove("is-visible");

  dom.cineLogoWrap.classList.remove("is-revealed");
  dom.cineTermLine1.classList.remove("is-visible");
  dom.cineTermLine2.classList.remove("is-visible");
  dom.cineFullName.textContent = fullName;
  dom.cineAttemptCode.textContent = attemptCode;

  dom.cinePhasePill.textContent = "⏪ REWINDING TIMELINE";
  dom.cinePhasePill.classList.remove("is-locked");
  dom.cineClock.textContent = "05:00 PM";
  dom.cineClock.classList.remove("is-locked");

  dom.cineTeaserSlot.classList.remove("hidden");
  dom.cineTeaserCard.classList.remove("is-flash");
  dom.cineTeaserTime.textContent = "";
  dom.cineTeaserText.textContent = "";

  dom.cineLockPanel.classList.add("hidden");
  dom.cineLockPanel.classList.remove("is-visible");
  dom.cineLockMessage.textContent = `تم استرجاع الزمن يا ${firstName}.. جهّز لبسك وابدأ إنقاذ اليوم!`;
}

function playCinematicRewindIntro(fullName, attemptCode) {
  const audio = pendingRewindAudio || createRewindAudioEngine();
  pendingRewindAudio = null;

  resetCinematicIntroDOM(fullName, attemptCode);
  dom.cinematicIntroOverlay.classList.remove("hidden");

  // Force reflow so CRT flash animation restarts cleanly on replay
  void dom.cineFlashLayer.offsetWidth;
  dom.cineFlashLayer.classList.add("is-flashing");

  return new Promise((resolve) => {
    const timers = [];
    let rafId = null;
    let settled = false;
    let teaserShownIdx = -1;

    function schedule(fn, delay) {
      const id = setTimeout(fn, delay);
      timers.push(id);
      return id;
    }

    function cleanupAndResolve() {
      if (settled) return;
      settled = true;
      timers.forEach((id) => clearTimeout(id));
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      dom.cinematicSkipBtn.removeEventListener("click", onSkip);
      audio.stopAll();
      dom.cinematicIntroOverlay.classList.add("hidden");
      resetCinematicIntroDOM("", "");
      resolve();
    }

    function onSkip() {
      cleanupAndResolve();
    }

    dom.cinematicSkipBtn.addEventListener("click", onSkip);

    function triggerTeaser(idx) {
      const item = INTRO_TEASERS[idx];
      if (!item) return;
      dom.cineTeaserTime.textContent = item.time;
      dom.cineTeaserText.textContent = item.text;
      dom.cineTeaserCard.classList.remove("is-flash");
      void dom.cineTeaserCard.offsetWidth;
      dom.cineTeaserCard.classList.add("is-flash");
      audio.playTeaserClick();
    }

    // ACT 1 (0.0s -> 1.5s): System Collapse
    audio.playAct1();
    schedule(() => {
      dom.cineLogoWrap.classList.add("is-revealed");
    }, 180);
    schedule(() => {
      dom.cineTermLine1.classList.add("is-visible");
    }, 420);
    schedule(() => {
      dom.cineTermLine2.classList.add("is-visible");
    }, 760);

    // ACT 2 (1.5s -> 4.5s): High-Speed Timeline Rewind
    schedule(() => {
      if (settled) return;
      dom.cineAct1.classList.remove("is-visible");
      dom.cineAct23.classList.add("is-visible");
      dom.cineTrackingBars.classList.add("is-active");
      audio.playAct2Sweep();

      const scrubStart = performance.now();
      const scrubDuration = 3000;

      function tickClock(now) {
        if (settled) return;
        const p = Math.min(1, (now - scrubStart) / scrubDuration);
        const currentMinutes = interpolateClockMinutes(p);
        dom.cineClock.textContent = formatClockMinutes(currentMinutes);

        for (let i = teaserShownIdx + 1; i < INTRO_TEASERS.length; i++) {
          if (p >= INTRO_TEASERS[i].threshold) {
            teaserShownIdx = i;
            triggerTeaser(i);
          }
        }

        if (p < 1) {
          rafId = requestAnimationFrame(tickClock);
        } else {
          rafId = null;
        }
      }

      rafId = requestAnimationFrame(tickClock);
    }, 1500);

    // ACT 3 (4.5s -> 6.0s): Timeline Lock-In
    schedule(() => {
      if (settled) return;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      dom.cineClock.textContent = "08:30 AM";
      dom.cineClock.classList.add("is-locked");
      dom.cinePhasePill.textContent = "TIMELINE LOCKED 🟢";
      dom.cinePhasePill.classList.add("is-locked");
      dom.cineTrackingBars.classList.remove("is-active");
      dom.cineTeaserSlot.classList.add("hidden");
      dom.cineLockPanel.classList.remove("hidden");
      requestAnimationFrame(() => dom.cineLockPanel.classList.add("is-visible"));
      audio.playAct3Chime();
    }, 4500);

    // Smooth 300ms fade-out before resolving at 6.0s
    schedule(() => {
      if (settled) return;
      dom.cinematicIntroOverlay.classList.add("is-fading-out");
    }, 5700);

    schedule(() => {
      cleanupAndResolve();
    }, 6000);
  });
}

function switchScreen(name) {
  dom.screenSplash.classList.remove("active");
  dom.screenStage.classList.remove("active");
  dom.screenFinal.classList.remove("active");
  if (name === "splash") dom.screenSplash.classList.add("active");
  if (name === "stage") dom.screenStage.classList.add("active");
  if (name === "final") dom.screenFinal.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateHUD({ time, stability, liveState, liveLabel }) {
  if (time !== undefined) dom.hudTime.textContent = time;
  if (stability !== undefined) {
    state.stability = Math.max(0, Math.min(100, Math.round(stability)));
    dom.hudStabilityText.textContent = `${state.stability}%`;
    dom.hudStabilityBar.style.width = `${state.stability}%`;
  }
  if (liveState) {
    dom.livePill.className = `live-pill ${liveState}`;
  }
  if (liveLabel) {
    dom.liveText.textContent = liveLabel;
  }
}

function getSignalById(id) {
  return SIGNALS.find((s) => s.id === id);
}

// ==========================================
// 8. INIT & SPLASH LOGIC
// ==========================================
function initSplash() {
  const map = getLocalAttemptsMap();
  const totalLocal = Object.values(map).reduce((a, b) => a + b, 0);
  if (totalLocal > 0) {
    dom.localAttemptHint.textContent = `عدد المحاولات المسجلة على هذا الجهاز: ${totalLocal}`;
  } else {
    dom.localAttemptHint.textContent = "";
  }
}

dom.fullNameInput.addEventListener("input", () => {
  dom.nameError.textContent = "";
});

dom.startForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const cleaned = normalizeName(dom.fullNameInput.value);
  const words = cleaned.split(" ").filter((w) => w.length >= 2);

  if (words.length < 3) {
    dom.nameError.textContent =
      "من فضلك اكتب الاسم الثلاثي كاملاً (3 أسماء على الأقل مفصولة بمسافات).";
    dom.fullNameInput.focus();
    return;
  }

  // Close mobile keyboard and guard against double-submit
  dom.fullNameInput.blur();
  if (document.activeElement && document.activeElement.blur) {
    document.activeElement.blur();
  }
  const startBtn = document.getElementById("startBtn");
  startBtn.disabled = true;

  // Initialize Web Audio synchronously inside the submit gesture
  pendingBreakingAudio = createBreakingNewsAudioEngine();

  resetSimulationState(cleaned);
  dom.hudCode.textContent = state.attemptCode;

  try {
    await playBreakingNewsCollapse(state.fullName, state.attemptCode);
  } finally {
    startBtn.disabled = false;
  }

  switchScreen("stage");
  startFailureBriefingPhase();
});

function resetSimulationState(fullName) {
  state.fullName = fullName;
  state.attemptCode = generateAttemptCode();
  state.attemptNumber = incrementLocalAttempt(fullName);
  state.stability = 0;
  state.phase = "dresscode";
  state.dressSelections = {};
  state.dressCodeStatus = "التزام كامل";
  state.dressCodeViolations = [];

  state.comms = {
    activeTab: "friend",
    chats: {
      friend: {
        currentNode: PRE_EVENT_CHATS.friend.startNode,
        messages: [
          {
            from: "in",
            text: PRE_EVENT_CHATS.friend.nodes[PRE_EVENT_CHATS.friend.startNode].incoming,
          },
        ],
        completed: false,
      },
      head: {
        currentNode: PRE_EVENT_CHATS.head.startNode,
        messages: [
          {
            from: "in",
            text: PRE_EVENT_CHATS.head.nodes[PRE_EVENT_CHATS.head.startNode].incoming,
          },
        ],
        completed: false,
      },
    },
  };

  state.unlockedSignals = [];
  state.usedDistractorIds = [];
  state.hourUsedDistractors = [];
  state.globalQuizCount = 0;
  state.signalFirstTryScore = 0;
  state.signalErrors = 0;
  state.currentHourIdx = 0;
  state.currentStepIdx = 0;
  state.quizQueue = [];
  state.quizIdx = 0;
  state.currentQuestion = null;
  state.hadErrorOnCurrentSignal = false;
  state.scenarioStep = 1;
  state.scenarioOutcomeText = "";
  state.selectedRescueSignal = null;
  state.flags = {
    coveredFriend: false,
    harshFriend: false,
    vipAngry: false,
    commsScore: 0,
    fieldScore: 0,
    badDecisions: 0,
    decisionNotes: [],
  };
  state.ending = null;

  dom.timelineStrip.classList.add("hidden");
  dom.floatingControlBtn.classList.add("hidden");
  dom.floatingControlBtn.classList.remove("is-sight-mode", "is-attention");
  updateHUD({
    time: "08:30 AM",
    stability: 10,
    liveState: "is-live",
    liveLabel: "TIMELINE — REWOUND",
  });
}

// ==========================================
// 8B. FAILURE BRIEFING NEWSPAPER (PRE-MISSION)
// ==========================================
function startFailureBriefingPhase() {
  state.phase = "briefing";
  updateHUD({
    time: "05:00 PM",
    stability: 0,
    liveState: "is-lost",
    liveLabel: "BREAKING NEWS — 05:00 PM",
  });

  dom.stageMount.innerHTML = `
    <article class="newspaper-card">
      <div class="paper-top-strip">
        <span>BREAKING NEWS — أرشيف الانهيار</span>
        <span>نسخة 05:00 PM</span>
      </div>

      <div class="paper-masthead">
        <img src="YLY.avif" alt="YLY" class="paper-logo" />
        <div class="paper-title-wrap">
          <h2 class="paper-title">جريدة REWIND</h2>
          <p class="paper-subtitle">النسخة الخاصة — غرفة كنترول YLY</p>
        </div>
        <img src="وزارة_الشباب_والرياضة.png" alt="وزارة الشباب والرياضة" class="paper-logo" />
      </div>

      <div class="paper-meta-bar">
        <div class="meta-cell">
          <span class="meta-k">المكلّف بالإنقاذ:</span>
          <strong class="meta-v">${state.fullName}</strong>
        </div>
        <div class="meta-cell">
          <span class="meta-k">كود المحاولة:</span>
          <strong class="meta-v mono">${state.attemptCode}</strong>
        </div>
        <div class="meta-cell">
          <span class="meta-k">حالة البث:</span>
          <strong class="meta-v">منهار 🔴</strong>
        </div>
      </div>

      <div class="paper-ending-tag is-crisis">عدد طارئ: فشل الإيفينت وإغلاق البث 🔴</div>

      <h1 class="paper-headline">انهيار تنظيمي يوقف بث إيفينت YLY المباشر.. وغرفة الكنترول تغلق التغطية!</h1>
      <p class="paper-lead">الساعة 5:00 مساءً: سلسلة أخطاء تنظيمية بدأت قبل فتح الأبواب وانتهت بأزمة على الهواء أمام الكاميرات وكبار الشخصيات.</p>

      <div class="paper-stats-grid">
        <div class="paper-stat-box">
          <span class="stat-label">حالة الدريس كود</span>
          <strong class="stat-value">مخالف</strong>
          <span class="stat-sub">مظهر عشوائي أمام الكاميرات</span>
        </div>
        <div class="paper-stat-box">
          <span class="stat-label">التواصل الصامت</span>
          <strong class="stat-value">0 / 9</strong>
          <span class="stat-sub">تضارب في الممرات</span>
        </div>
        <div class="paper-stat-box">
          <span class="stat-label">استقرار البث</span>
          <strong class="stat-value">0%</strong>
          <span class="stat-sub">SIGNAL LOST 🔴</span>
        </div>
      </div>

      <div class="paper-decisions-box">
        <div class="decisions-title">أسباب فشل الإيفينت في التايم لاين الأصلي (مطلوب تمنعها دلوقتي):</div>
        <ul class="paper-failure-list">
          <li><strong>08:30 AM — قبل التجمع:</strong> مخالفات في الدريس كود، تستّر على تأخير زميل، وتمام غير واضح في جروب تنظيم الإيفنت.</li>
          <li><strong>10:15 AM — الكواليس والممر الأوسط:</strong> خلافات شخصية قبل فتح الباب ووقفة عشوائية للتيم بدون محاذاة أمام دخول الـ VIPs.</li>
          <li><strong>11:40 AM — الكاميرات والـ VIPs:</strong> انفعال وارتباك مع ضيف VIP غاضب على الهواء، وضوضاء في القاعة وقت الكلمة الرئيسية.</li>
          <li><strong>01:10 PM — ذروة الضغط والبوابة:</strong> غياب المبادرة والتبديل عند إرهاق فريق الباب، وتأخر تسليم تاسك الشهادات.</li>
          <li><strong>02:30 PM — أزمة المسرح والحسم:</strong> فشل التواصل الصامت السريع عند اهتزاز ستاند الإضاءة وفصل المايك، مما أنهى البث في 05:00 PM.</li>
        </ul>
      </div>

      <div class="paper-footer">
        <span>YOUTH LEADING YOUTH — COLLAPSED TIMELINE</span>
        <span>REWIND — LIVE CONTROL EDITION</span>
      </div>
    </article>

    <div class="rewind-opportunity-box briefing-cta-btn">
      <p class="rewind-opportunity-text">
        جاتلك الفرصة إنك ترجع بالزمن وتصلّح كل اللي حصل على المباشر ده!
      </p>
      <button type="button" class="btn btn-primary btn-rewind-start" id="triggerRewindBtn">
        ⏪ ارجع بالزمن وأنقذ البث (08:30 AM)
      </button>
    </div>
  `;

  const triggerBtn = document.getElementById("triggerRewindBtn");
  triggerBtn.addEventListener("click", async () => {
    triggerBtn.disabled = true;
    pendingRewindAudio = createRewindAudioEngine();
    try {
      await playCinematicRewindIntro(state.fullName, state.attemptCode);
    } finally {
      triggerBtn.disabled = false;
    }
    startDressCodePhase();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ==========================================
// 9. PHASE 1A: DRESS CODE (SILENT CHECK)
// ==========================================
function startDressCodePhase() {
  state.phase = "dresscode";
  updateHUD({
    time: "08:30 AM",
    stability: 10,
    liveState: "is-live",
    liveLabel: "TIMELINE — REWOUND",
  });

  // Shuffle options once per slot
  const renderedSlots = DRESS_CODE_SLOTS.map((slot) => ({
    ...slot,
    shuffledOptions: shuffleArray(slot.options),
  }));

  dom.stageMount.innerHTML = `
    <div class="broadcast-panel">
      <div class="phase-banner">
        <span class="phase-tag">👕 08:30 AM — دولاب الدريس كود</span>
        <span class="hour-status-pill is-alert">قبل التجمع</span>
      </div>
      <h2 class="stage-title">جهّز لبسك قبل ما تنزل</h2>
      <p class="stage-desc">اختار طقم الإيفينت المناسب من الـ 5 خانات اللي تحت عشان تتحرك على نقطة التجمع.</p>
      <div id="wardrobeContainer"></div>
      <button type="button" class="btn btn-primary" id="confirmDressBtn" disabled>
        تأكيد اللبس وفتح الموبايل 📱
      </button>
    </div>
  `;

  const container = document.getElementById("wardrobeContainer");
  const confirmBtn = document.getElementById("confirmDressBtn");

  renderedSlots.forEach((slot) => {
    const slotEl = document.createElement("div");
    slotEl.className = "wardrobe-slot";
    slotEl.innerHTML = `<div class="slot-title">${slot.label}</div><div class="slot-options"></div>`;
    const optsWrap = slotEl.querySelector(".slot-options");

    slot.shuffledOptions.forEach((optText) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wardrobe-opt";
      btn.textContent = optText;
      btn.addEventListener("click", () => {
        state.dressSelections[slot.key] = optText;
        optsWrap.querySelectorAll(".wardrobe-opt").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        confirmBtn.disabled = Object.keys(state.dressSelections).length < DRESS_CODE_SLOTS.length;
      });
      optsWrap.appendChild(btn);
    });

    container.appendChild(slotEl);
  });

  // Silent evaluation on submit — NO alert, NO warning!
  confirmBtn.addEventListener("click", () => {
    const violations = [];
    DRESS_CODE_SLOTS.forEach((slot) => {
      const chosen = state.dressSelections[slot.key];
      if (chosen !== slot.correct) {
        violations.push(`${slot.label.replace(/^\d+\.\s*/, "")}: ${chosen}`);
      }
    });
    state.dressCodeViolations = violations;
    state.dressCodeStatus = violations.length === 0 ? "التزام كامل" : "مخالف";
    startCommsPhase();
  });
}

// ==========================================
// 10. PHASE 1B: PRE-EVENT COMMS (WHATSAPP)
// ==========================================
function startCommsPhase() {
  state.phase = "comms";
  updateHUD({ time: "08:30 AM", stability: 15 });

  // Show Floating Phone Button
  dom.floatingControlBtn.classList.remove("hidden", "is-sight-mode");
  dom.fabIcon.textContent = "📱";
  dom.fabLabel.textContent = "الموبايل";
  updatePhoneFabBadge();

  renderCommsUI();
}

function updatePhoneFabBadge() {
  const pending =
    (!state.comms.chats.friend.completed ? 1 : 0) +
    (!state.comms.chats.head.completed ? 1 : 0);
  dom.fabBadge.textContent = String(pending);
  dom.fabBadge.classList.toggle("hidden", pending === 0);
}

function renderCommsUI() {
  const activeId = state.comms.activeTab;
  const chatMeta = PRE_EVENT_CHATS[activeId];
  const chatState = state.comms.chats[activeId];
  const bothDone = state.comms.chats.friend.completed && state.comms.chats.head.completed;

  let choicesHtml = "";
  if (!chatState.completed) {
    const nodeObj = chatMeta.nodes[chatState.currentNode];
    const currentChoices = nodeObj ? nodeObj.choices : [];

    choicesHtml = currentChoices
      .map(
        (c, idx) =>
          `<button type="button" class="wa-choice-btn" data-choice-idx="${idx}">${c.text}</button>`
      )
      .join("");
  } else {
    const otherId = activeId === "friend" ? "head" : "friend";
    const otherDone = state.comms.chats[otherId].completed;
    choicesHtml = otherDone
      ? `<div style="text-align:center;font-size:0.82rem;color:#86efac;font-weight:700;padding:6px;">✅ خلّصت كل الرسايل.. جاهز تدخل القاعة!</div>`
      : `<button type="button" class="wa-choice-btn" id="switchChatHintBtn" style="text-align:center;color:#00a884;font-weight:800;">افتح شات "${PRE_EVENT_CHATS[otherId].tabTitle}" للرد ⬅️</button>`;
  }

  const bubblesHtml = chatState.messages
    .map((m) => `<div class="wa-bubble is-${m.from}">${m.text}</div>`)
    .join("");

  dom.stageMount.innerHTML = `
    <div class="broadcast-panel" id="commsPanel">
      <div class="phase-banner">
        <span class="phase-tag">📱 08:30 AM — PRE-EVENT COMMS</span>
        <span class="hour-status-pill is-alert">رسايل مهمة</span>
      </div>
      <h2 class="stage-title">شيك على الواتساب قبل ما تدخل</h2>
      <p class="stage-desc">عندك شاتين لازم تخلص ردودهم قبل ما تبدأ الشيفت.</p>

      <div class="phone-frame">
        <div class="phone-status-bar">
          <span>08:32 AM</span>
          <span>5G • 92%</span>
        </div>
        <div class="wa-tabs">
          <button type="button" class="wa-tab ${activeId === "friend" ? "is-active" : ""} ${state.comms.chats.friend.completed ? "is-done" : ""}" data-tab="friend">
            <span>صاحبك</span>
            <span class="wa-badge">${state.comms.chats.friend.completed ? "✓" : "1"}</span>
          </button>
          <button type="button" class="wa-tab ${activeId === "head" ? "is-active" : ""} ${state.comms.chats.head.completed ? "is-done" : ""}" data-tab="head">
            <span>جروب تنظيم الإيفنت</span>
            <span class="wa-badge">${state.comms.chats.head.completed ? "✓" : "1"}</span>
          </button>
        </div>

        <div class="wa-chat-header">
          <div class="wa-avatar">${chatMeta.avatar}</div>
          <div>
            <div class="wa-contact-name">${chatMeta.name}</div>
            <div class="wa-contact-sub">${chatMeta.sub}</div>
          </div>
        </div>

        <div class="wa-messages" id="waMessagesBox">${bubblesHtml}</div>
        <div class="wa-choices">${choicesHtml}</div>
      </div>

      <button type="button" class="btn btn-primary" id="enterVenueBtn" ${bothDone ? "" : "disabled"}>
        دخول القاعة — 10:15 AM 🚪
      </button>
    </div>
  `;

  const msgBox = document.getElementById("waMessagesBox");
  msgBox.scrollTop = msgBox.scrollHeight;

  document.querySelectorAll(".wa-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      state.comms.activeTab = tabBtn.dataset.tab;
      renderCommsUI();
    });
  });

  const switchHint = document.getElementById("switchChatHintBtn");
  if (switchHint) {
    switchHint.addEventListener("click", () => {
      state.comms.activeTab = activeId === "friend" ? "head" : "friend";
      renderCommsUI();
    });
  }

  document.querySelectorAll(".wa-choice-btn[data-choice-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.choiceIdx);
      handleChatChoice(activeId, idx);
    });
  });

  document.getElementById("enterVenueBtn").addEventListener("click", enterVenueTransition);
}

function handleChatChoice(chatId, idx) {
  const chatMeta = PRE_EVENT_CHATS[chatId];
  const chatState = state.comms.chats[chatId];
  if (chatState.completed) return;

  const nodeObj = chatMeta.nodes[chatState.currentNode];
  const picked = nodeObj && nodeObj.choices[idx];
  if (!picked) return;

  chatState.messages.push({ from: "out", text: picked.text });
  if (picked.reply) {
    chatState.messages.push({ from: "in", text: picked.reply });
  }
  applyCommsEffect(picked.effect);

  if (picked.nextNode && chatMeta.nodes[picked.nextNode]) {
    chatState.currentNode = picked.nextNode;
  } else {
    chatState.completed = true;
  }

  updatePhoneFabBadge();
  renderCommsUI();
}

function applyCommsEffect(eff) {
  if (!eff) return;
  if (eff.coveredFriend) state.flags.coveredFriend = true;
  if (eff.harshFriend) state.flags.harshFriend = true;
  if (eff.commsScore) state.flags.commsScore += eff.commsScore;
  if (eff.badDecisions) state.flags.badDecisions += eff.badDecisions;
  if (eff.note) state.flags.decisionNotes.push(eff.note);
}

// ==========================================
// 11. TRANSITION: 10:15 AM ON DUTY
// ==========================================
async function enterVenueTransition() {
  // Transform floating button from Phone -> Line of Sight in exact same position
  dom.floatingControlBtn.classList.add("is-sight-mode");
  dom.fabIcon.textContent = "👁️";
  dom.fabLabel.textContent = "خط النظر";
  updateSightBadge();

  await showTransition(
    "📵",
    "ON DUTY — 10:15 AM",
    "📵 ON DUTY — الموبايلات في الجيب.. الإيفينت بدأ لايف!",
    2300
  );

  state.phase = "field";
  dom.timelineStrip.classList.remove("hidden");
  startFieldHour(0);
}

function updateSightBadge() {
  const count = state.unlockedSignals.length;
  dom.fabBadge.classList.remove("hidden");
  dom.fabBadge.textContent = `${count}/9`;
  dom.sightDrawerSub.textContent = `${count} / 9 إشارات مفتوحة`;
}

// ==========================================
// 12. PHASE 2: 4 FIELD HOURS
// ==========================================
function updateTimelineNodes(activeIdx) {
  const nodes = dom.timelineStrip.querySelectorAll(".tl-node");
  nodes.forEach((node, idx) => {
    node.classList.remove("is-active", "is-restored");
    if (idx < activeIdx) node.classList.add("is-restored");
    else if (idx === activeIdx) node.classList.add("is-active");
  });
}

function startFieldHour(hourIdx) {
  state.currentHourIdx = hourIdx;
  state.currentStepIdx = 0;
  state.hourUsedDistractors = [];
  const hour = FIELD_HOURS[hourIdx];

  updateTimelineNodes(hourIdx);
  updateHUD({
    time: hour.time,
    liveState: "is-lost",
    liveLabel: `ALERT — ${hour.time}`,
  });

  // Prepare randomized signal quiz queue for this hour
  state.quizQueue = shuffleArray(hour.unlockIds);
  state.quizIdx = 0;
  prepareNextSignalQuestion();
}

function prepareNextSignalQuestion() {
  const signalId = state.quizQueue[state.quizIdx];
  const targetSignal = getSignalById(signalId);

  // Alternate Pattern 1 (silent image -> 4 texts) and Pattern 2 (text -> 4 silent images) cleanly
  const pattern = state.globalQuizCount % 2 === 0 ? 1 : 2;
  state.globalQuizCount += 1;

  // Pick 3 non-repeating distractors (never repeat within same hour, avoid session repeats)
  let pool = SIGNALS.filter(
    (s) =>
      s.id !== signalId &&
      !state.hourUsedDistractors.includes(s.id) &&
      !state.usedDistractorIds.includes(s.id)
  );
  if (pool.length < 3) {
    state.usedDistractorIds = [];
    pool = SIGNALS.filter(
      (s) => s.id !== signalId && !state.hourUsedDistractors.includes(s.id)
    );
  }

  const distractors = shuffleArray(pool).slice(0, 3);
  distractors.forEach((d) => {
    state.hourUsedDistractors.push(d.id);
    if (!state.usedDistractorIds.includes(d.id)) {
      state.usedDistractorIds.push(d.id);
    }
  });

  const options = shuffleArray([targetSignal, ...distractors]);

  state.hadErrorOnCurrentSignal = false;
  state.currentQuestion = {
    targetSignal,
    pattern,
    options,
  };

  renderFieldHourStep();
}

function renderFieldHourStep() {
  const hour = FIELD_HOURS[state.currentHourIdx];
  const step = state.currentStepIdx;

  const stepPillsHtml = `
    <div class="step-pills">
      <div class="step-pill ${step === 0 ? "is-current" : "is-done"}">1. فتح الإشارات</div>
      <div class="step-pill ${step === 1 ? "is-current" : step > 1 ? "is-done" : ""}">2. موقف ميداني</div>
      <div class="step-pill ${step === 2 ? "is-current" : ""}">3. REWIND ⏪</div>
    </div>
  `;

  if (step === 0) {
    renderSignalQuizStep(hour, stepPillsHtml);
  } else if (step === 1) {
    renderBranchingScenarioStep(hour, stepPillsHtml);
  } else {
    renderRescueRewindStep(hour, stepPillsHtml);
  }
}

// --- STEP 1: SILENT SIGNAL QUIZ ---
function renderSignalQuizStep(hour, stepPillsHtml) {
  const q = state.currentQuestion;
  const totalInHour = state.quizQueue.length;
  const currentNum = state.quizIdx + 1;

  let bodyHtml = "";
  if (q.pattern === 1) {
    // Pattern 1: Silent image (NO text on or under image!) + 4 situation options
    const optsHtml = q.options
      .map(
        (opt) =>
          `<button type="button" class="quiz-option-btn" data-sig-id="${opt.id}">${opt.situation}</button>`
      )
      .join("");

    bodyHtml = `
      <div class="signal-prompt-card">
        <div class="signal-image-stage">
          <img src="${q.targetSignal.img}" alt="إشارة تنظيمية صامتة" />
        </div>
        <p style="font-size:0.84rem;color:#94a3b8;text-align:center;font-weight:700;">
          أي موقف بيعبّر عن الإشارة الصامتة دي؟
        </p>
      </div>
      <div class="quiz-options-list">${optsHtml}</div>
    `;
  } else {
    // Pattern 2: Situation text + 4 silent images (NO labels!)
    const imgsHtml = q.options
      .map(
        (opt) => `
          <button type="button" class="quiz-img-btn" data-sig-id="${opt.id}" aria-label="اختيار إشارة">
            <img src="${opt.img}" alt="خيار إشارة صامتة" />
          </button>
        `
      )
      .join("");

    bodyHtml = `
      <div class="signal-prompt-card">
        <div class="signal-situation-text">${q.targetSignal.situation}</div>
      </div>
      <p style="font-size:0.84rem;color:#94a3b8;margin-bottom:8px;font-weight:700;">
        اختار صورة الإشارة الصح للموقف ده:
      </p>
      <div class="quiz-images-grid">${imgsHtml}</div>
    `;
  }

  dom.stageMount.innerHTML = `
    <div class="broadcast-panel">
      <div class="phase-banner">
        <span class="phase-tag">🕐 ${hour.time} — ${hour.title}</span>
        <span class="hour-status-pill is-alert">إشارة ${currentNum} من ${totalInHour}</span>
      </div>
      ${stepPillsHtml}
      <h2 class="stage-title">اختبار فتح إشارات الساعة</h2>
      ${bodyHtml}
    </div>
  `;

  const selector = q.pattern === 1 ? ".quiz-option-btn" : ".quiz-img-btn";
  dom.stageMount.querySelectorAll(selector).forEach((btn) => {
    btn.addEventListener("click", () => {
      const pickedId = btn.dataset.sigId;
      if (pickedId === q.targetSignal.id) {
        if (!state.hadErrorOnCurrentSignal) {
          state.signalFirstTryScore += 1;
        }
        if (!state.unlockedSignals.includes(q.targetSignal.id)) {
          state.unlockedSignals.push(q.targetSignal.id);
        }
        updateSightBadge();
        showToast(`🔓 تم فتح إشارة: ${q.targetSignal.name}`);

        state.quizIdx += 1;
        if (state.quizIdx < state.quizQueue.length) {
          prepareNextSignalQuestion();
        } else {
          state.currentStepIdx = 1;
          state.scenarioStep = 1;
          state.scenarioOutcomeText = "";
          renderFieldHourStep();
        }
      } else {
        state.signalErrors += 1;
        state.hadErrorOnCurrentSignal = true;
        btn.classList.remove("is-wrong-shake");
        void btn.offsetWidth;
        btn.classList.add("is-wrong-shake");
        showToast("❌ إشارة غير مطابقة.. ركز في الموقف وجرب تاني", true);
      }
    });
  });
}

// --- STEP 2: 2-STEP BRANCHING SCENARIO ---
function renderBranchingScenarioStep(hour, stepPillsHtml) {
  const sc = hour.scenario;
  let promptText = sc.intro;
  let choices = sc.step1Choices;

  if (state.scenarioStep === 2 && state.pendingScenarioStep1) {
    promptText = state.pendingScenarioStep1.step2Prompt;
    choices = state.pendingScenarioStep1.step2Choices;
  }

  const outcomeHtml = state.scenarioOutcomeText
    ? `<div class="scenario-outcome">${state.scenarioOutcomeText}</div>`
    : "";

  const choicesHtml = choices
    .map(
      (c, idx) =>
        `<button type="button" class="quiz-option-btn" data-sc-idx="${idx}">${c.text}</button>`
    )
    .join("");

  dom.stageMount.innerHTML = `
    <div class="broadcast-panel">
      <div class="phase-banner">
        <span class="phase-tag">🕐 ${hour.time} — ${hour.title}</span>
        <span class="hour-status-pill is-alert">${sc.badge}</span>
      </div>
      ${stepPillsHtml}
      <h2 class="stage-title">قرار ميداني عاجل</h2>
      <div class="scenario-box">
        ${outcomeHtml}
        <div class="scenario-bubble">${promptText}</div>
        <div class="quiz-options-list">${choicesHtml}</div>
      </div>
    </div>
  `;

  dom.stageMount.querySelectorAll("[data-sc-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.scIdx);
      if (state.scenarioStep === 1) {
        const picked = sc.step1Choices[idx];
        state.flags.fieldScore += picked.score || 0;
        state.flags.badDecisions += picked.bad || 0;
        if (picked.vipAngry) state.flags.vipAngry = true;
        if (picked.note) state.flags.decisionNotes.push(picked.note);

        state.pendingScenarioStep1 = picked;
        state.scenarioOutcomeText = picked.outcome;
        state.scenarioStep = 2;
        renderFieldHourStep();
      } else {
        const picked = state.pendingScenarioStep1.step2Choices[idx];
        state.flags.fieldScore += picked.score || 0;
        state.flags.badDecisions += picked.bad || 0;
        if (picked.vipAngry) state.flags.vipAngry = true;

        showToast(picked.finalOutcome, (picked.bad || 0) > 0);
        state.currentStepIdx = 2;
        state.selectedRescueSignal = null;
        renderFieldHourStep();
      }
    });
  });
}

// --- STEP 3: SEND SIGNAL FROM LINE OF SIGHT & REWIND ---
function renderRescueRewindStep(hour, stepPillsHtml) {
  const isReady = state.selectedRescueSignal === hour.requiredSignal;
  const sigObj = state.selectedRescueSignal
    ? getSignalById(state.selectedRescueSignal)
    : null;

  if (!isReady) {
    dom.floatingControlBtn.classList.add("is-attention");
  } else {
    dom.floatingControlBtn.classList.remove("is-attention");
  }

  dom.stageMount.innerHTML = `
    <div class="broadcast-panel">
      <div class="phase-banner">
        <span class="phase-tag">🕐 ${hour.time} — ${hour.title}</span>
        <span class="hour-status-pill ${isReady ? "is-restored" : "is-alert"}">
          ${isReady ? "READY TO REWIND" : "SIGNAL NEEDED"}
        </span>
      </div>
      ${stepPillsHtml}

      <div class="rescue-card">
        <h2 class="stage-title">إرسال الإشارة والإنقاذ</h2>
        <p class="stage-desc" style="margin-bottom:10px;">${hour.rescuePrompt}</p>

        <div class="selected-signal-preview ${isReady ? "is-ready" : ""}">
          ${
            sigObj
              ? `<img src="${sigObj.img}" alt="${sigObj.name}" />
                 <strong style="color:#86efac;">✅ تم اختيار إشارة: ${sigObj.name}</strong>`
              : `<span style="color:#94a3b8;font-size:0.86rem;font-weight:700;">افتح قايمة 👁️ خط النظر واختار الإشارة المناسبة للموقف</span>`
          }
        </div>

        <button type="button" class="btn btn-secondary" id="openSightInlineBtn" style="margin-bottom:10px;">
          👁️ افتح خط النظر (${state.unlockedSignals.length}/9)
        </button>

        <button type="button" class="btn ${isReady ? "btn-rewind-rescue" : "btn-secondary"}" id="executeRewindBtn" ${isReady ? "" : "disabled"}>
          ⏪ REWIND — استعادة الساعة ${hour.time}
        </button>
      </div>
    </div>
  `;

  document.getElementById("openSightInlineBtn").addEventListener("click", () => {
    openSightDrawer(true);
  });

  document.getElementById("executeRewindBtn").addEventListener("click", async () => {
    dom.floatingControlBtn.classList.remove("is-attention");
    const progressiveStability = computeProgressiveStability(state.currentHourIdx);
    updateHUD({
      stability: progressiveStability,
      liveState: "is-restored",
      liveLabel: `RESTORED 🟢 ${hour.time}`,
    });

    const nextHourTime =
      state.currentHourIdx + 1 < FIELD_HOURS.length
        ? FIELD_HOURS[state.currentHourIdx + 1].time
        : "05:00 PM";

    await playClockAdvanceTransition(
      hour.time,
      nextHourTime,
      `RESTORED — ${hour.time}`,
      nextHourTime === "05:00 PM"
        ? "تم استعادة التايم لاين بالكامل.. جاري التوجه للبث النهائي (05:00 PM)!"
        : `تم استعادة ${hour.time} بنجاح! جاري الانتقال إلى ${nextHourTime}...`,
      1600
    );

    if (state.currentHourIdx + 1 < FIELD_HOURS.length) {
      startFieldHour(state.currentHourIdx + 1);
    } else {
      finishSimulation();
    }
  });
}

function computeFinalStability() {
  let score = 20;

  // Dress code (up to 20)
  score += Math.max(0, 20 - state.dressCodeViolations.length * 5);

  // Comms + Field decisions (up to 35)
  const rawDecisionPts = state.flags.commsScore + state.flags.fieldScore; // max 12 + 24 = 36
  let decisionPart = Math.round((rawDecisionPts / 36) * 35);
  if (state.flags.coveredFriend) decisionPart -= 8;
  if (state.flags.vipAngry) decisionPart -= 10;
  score += Math.max(0, decisionPart);

  // Signals accuracy (up to 25)
  const signalPart =
    Math.round((state.signalFirstTryScore / 9) * 25) -
    Math.min(12, state.signalErrors * 2);
  score += Math.max(0, signalPart);

  return Math.max(15, Math.min(100, score));
}

function computeProgressiveStability(completedHourIdx) {
  const projected = computeFinalStability();
  return Math.round(15 + (projected - 15) * ((completedHourIdx + 1) / FIELD_HOURS.length));
}

// ==========================================
// 13. LINE OF SIGHT DRAWER (👁️ خط النظر)
// ==========================================
dom.floatingControlBtn.addEventListener("click", () => {
  if (state.phase === "comms") {
    const panel = document.getElementById("commsPanel");
    if (panel) panel.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  const canSelect = state.phase === "field" && state.currentStepIdx === 2;
  openSightDrawer(canSelect);
});

dom.closeSightDrawerBtn.addEventListener("click", closeSightDrawer);
dom.sightDrawerBackdrop.addEventListener("click", (e) => {
  if (e.target === dom.sightDrawerBackdrop) closeSightDrawer();
});

function openSightDrawer(selectMode = false) {
  dom.sightSelectHint.classList.toggle("hidden", !selectMode);
  dom.sightGrid.innerHTML = "";

  SIGNALS.forEach((sig) => {
    const unlocked = state.unlockedSignals.includes(sig.id);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `sight-card ${unlocked ? "is-unlocked" : "is-locked"} ${unlocked && selectMode ? "is-selectable" : ""}`;
    card.disabled = !unlocked || !selectMode;

    if (unlocked) {
      card.innerHTML = `
        <img src="${sig.img}" alt="${sig.name}" class="sight-thumb" />
        <span class="sight-name">${sig.name}</span>
      `;
      if (selectMode) {
        card.addEventListener("click", () => {
          const hour = FIELD_HOURS[state.currentHourIdx];
          if (sig.id === hour.requiredSignal) {
            state.selectedRescueSignal = sig.id;
            closeSightDrawer();
            showToast(`📡 تم إرسال إشارة "${sig.name}" — اضغط REWIND!`);
            renderFieldHourStep();
          } else {
            state.signalErrors += 1;
            card.classList.remove("is-wrong-shake");
            void card.offsetWidth;
            card.classList.add("is-wrong-shake");
            showToast("❌ دي مش الإشارة المناسبة للموقف ده.. اختار غيرها", true);
          }
        });
      }
    } else {
      card.innerHTML = `
        <span class="sight-lock-icon">🔒</span>
        <span class="sight-name">إشارة مقفولة</span>
      `;
    }

    dom.sightGrid.appendChild(card);
  });

  dom.sightDrawerBackdrop.classList.remove("hidden");
}

function closeSightDrawer() {
  dom.sightDrawerBackdrop.classList.add("hidden");
}

// ==========================================
// 14. FINAL SCREEN: TIMELINE NEWSPAPER + SHEETS
// ==========================================
function resolveTimelineEnding(finalStability) {
  const name = state.fullName;
  const hasDressViolations = state.dressCodeViolations.length > 0;
  const highSignalErrors = state.signalErrors >= 4 || state.signalFirstTryScore <= 5;

  // Ending 3: Covered friend in 08:30 chat
  if (state.flags.coveredFriend) {
    return {
      type: "crisis",
      tag: "مانشيت: تحقيق داخلي",
      headline:
        "تأخر مفاجئ يربك البوابة.. وتحقيق داخلي بسبب التستر على صديق قبل التجمع!",
      lead: `رغم محاولات ${name} في إدارة الميدان، غياب الشفافية في تمام 08:30 AM سبب ارتباكاً في توزيع الباب عند افتتاح القاعة.`,
    };
  }

  // Ending 4: Angry clash with VIP in 11:40
  if (state.flags.vipAngry) {
    return {
      type: "crisis",
      tag: "مانشيت: أزمة على الهواء",
      headline:
        "مشادة كلامية على الهواء تطيح بالبث.. ضيف VIP يغادر القاعة غاضباً!",
      lead: `انفعال لحظي أمام الكاميرات في الساعة 11:40 AM حوّل الموقف البسيط إلى أزمة بث مباشر أثرت على صورة YLY.`,
    };
  }

  // Ending 5: Silent communication failure (too many signal errors)
  if (highSignalErrors) {
    return {
      type: "crisis",
      tag: "مانشيت: خلل التواصل الصامت",
      headline:
        "إشارات خاطئة تربك الممرات.. القاعة تخرج عن السيطرة رغم محاولات الإنقاذ!",
      lead: `سُجلت ${state.signalErrors} أخطاء في قراءة وإرسال الإشارات الصامتة لـ ${name}، مما أدى لتضارب الحركة داخل الممرات.`,
    };
  }

  // Ending 2: Strong organizing but caught in dress code traps
  if (hasDressViolations && state.flags.badDecisions <= 1) {
    return {
      type: "warning",
      tag: "مانشيت: مخالفة دريس كود",
      headline: `نجاح تنظيمي مبهر لـ ${name}.. لكن الكاميرات تلتقطه بمخالفة دريس كود في قلب القاعة!`,
      lead: `المخالفات المرصودة بالصور: ${state.dressCodeViolations.join("، ")}.`,
    };
  }

  // Ending 1: Legendary Ending (full dress code + pro decisions + high signal accuracy)
  if (
    !hasDressViolations &&
    state.flags.badDecisions === 0 &&
    state.signalErrors <= 1 &&
    state.signalFirstTryScore >= 8
  ) {
    return {
      type: "legendary",
      tag: "مانشيت: نهاية أسطورية 🏆",
      headline: `إيفينت YLY يتصدر الترند.. المنظم ${name} ينقذ البث المباشر باحترافية تامة!`,
      lead: `التزام كامل بالدريس كود، قرارات ميدانية منضبطة، ودقة عالية في التواصل الصامت بنسبة استقرار ${finalStability}%.`,
    };
  }

  // Ending 6: Narrow Escape (average / mixed performance)
  return {
    type: "warning",
    tag: "مانشيت: نجاة في اللحظة الأخيرة",
    headline: `بأعجوبة.. ${name} يوقف انهيار البث في اللحظات الأخيرة وسط ملاحظات تنظيمية!`,
    lead: `الحدث استمر حتى النهاية بنسبة استقرار ${finalStability}%، مع توصية بمراجعة الملاحظات التنظيمية في المرات القادمة.`,
  };
}

function finishSimulation() {
  state.phase = "final";
  dom.timelineStrip.classList.add("hidden");
  dom.floatingControlBtn.classList.add("hidden");

  const finalStability = computeFinalStability();
  const ending = resolveTimelineEnding(finalStability);
  state.ending = ending;

  const isRestored = finalStability >= 65 && ending.type !== "crisis";
  updateHUD({
    time: "05:00 PM",
    stability: finalStability,
    liveState: isRestored ? "is-restored" : "is-lost",
    liveLabel: isRestored ? "LIVE — RESTORED 🟢" : "LIVE — UNSTABLE 🔴",
  });

  // Populate Newspaper Front Page
  const nowEgypt = new Date().toLocaleDateString("ar-EG", {
    timeZone: "Africa/Cairo",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  dom.paperDateText.textContent = nowEgypt;
  dom.paperName.textContent = state.fullName;
  dom.paperCode.textContent = state.attemptCode;
  dom.paperAttempt.textContent = `#${state.attemptNumber}`;

  dom.paperEndingTag.textContent = ending.tag;
  dom.paperEndingTag.className = "paper-ending-tag";
  if (ending.type === "legendary") dom.paperEndingTag.classList.add("is-legendary");
  if (ending.type === "crisis") dom.paperEndingTag.classList.add("is-crisis");

  dom.paperHeadline.textContent = ending.headline;
  dom.paperLead.textContent = ending.lead;

  dom.paperDressStatus.textContent = state.dressCodeStatus;
  dom.paperDressViolations.textContent =
    state.dressCodeViolations.length > 0
      ? state.dressCodeViolations.join(" • ")
      : "مظهر مثالي 100%";

  dom.paperSignalScore.textContent = `${state.signalFirstTryScore} / 9`;
  dom.paperSignalErrors.textContent = `أخطاء: ${state.signalErrors}`;

  dom.paperStability.textContent = `${finalStability}%`;
  dom.paperBroadcastBadge.textContent = isRestored ? "RESTORED 🟢" : "AT RISK 🔴";

  const summaryText =
    state.flags.decisionNotes.length > 0
      ? state.flags.decisionNotes.join(" | ")
      : "تم استكمال اليوم التنظيمي بالكامل.";
  dom.paperDecisions.textContent = summaryText;

  switchScreen("final");

  // Send automatically to Google Sheets
  sendResultToGoogleSheets(finalStability, ending.headline, summaryText);
}

async function sendResultToGoogleSheets(finalStability, headline, summaryText) {
  if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === "YOUR_APPS_SCRIPT_EXEC_URL_HERE") {
    dom.sheetSyncStatus.textContent =
      "تم حفظ المحاولة محلياً (أضف رابط Google Apps Script في app.js للتسجيل في الشيت)";
    return;
  }

  const payload = {
    fullName: state.fullName,
    attemptCode: state.attemptCode,
    localAttemptNumber: state.attemptNumber,
    dressCodeStatus: state.dressCodeStatus,
    dressCodeViolations:
      state.dressCodeViolations.length > 0
        ? state.dressCodeViolations.join("، ")
        : "لا يوجد",
    signalScore: state.signalFirstTryScore,
    signalErrors: state.signalErrors,
    stability: finalStability,
    headline: headline,
    decisionsSummary: summaryText,
  };

  try {
    dom.sheetSyncStatus.textContent = "جاري تسجيل النتيجة في سجل YLY...";
    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });
    dom.sheetSyncStatus.textContent = "✅ تم إرسال النتيجة إلى سجل التايم لاين بنجاح";
  } catch (err) {
    console.error("Sheets sync error:", err);
    dom.sheetSyncStatus.textContent =
      "⚠️ تعذر الاتصال بالسيرفر حالياً، لكن الجريدة جاهزة للتحميل";
  }
}

// ==========================================
// 15. PNG DOWNLOAD (html2canvas) & REPLAY
// ==========================================
async function prepareImagesForCanvas(containerEl) {
  const imgs = Array.from(containerEl.querySelectorAll("img"));
  const originals = [];

  for (const img of imgs) {
    if (!img.complete || img.naturalWidth === 0) continue;
    // Convert AVIF or any non-PNG image to PNG dataURL so html2canvas captures it reliably
    if (img.src.toLowerCase().includes(".avif")) {
      try {
        const c = document.createElement("canvas");
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0);
        const pngData = c.toDataURL("image/png");
        originals.push({ img, src: img.src });
        img.src = pngData;
      } catch {
        // Ignore if tainted on file://
      }
    }
  }
  return originals;
}

dom.downloadPngBtn.addEventListener("click", async () => {
  if (typeof html2canvas === "undefined") {
    showToast("مكتبة تصدير الصور لم يتم تحميلها بعد.. تأكد من الاتصال بالإنترنت", true);
    return;
  }

  dom.downloadPngBtn.disabled = true;
  const prevText = dom.downloadPngBtn.innerHTML;
  dom.downloadPngBtn.innerHTML = "<span>⏳ جاري تجهيز الصورة...</span>";

  let swapped = [];
  try {
    swapped = await prepareImagesForCanvas(dom.newspaperCard);
    const canvas = await html2canvas(dom.newspaperCard, {
      scale: 2,
      backgroundColor: "#f5f0e4",
      useCORS: true,
      logging: false,
    });

    const link = document.createElement("a");
    const safeCode = state.attemptCode || "RWD";
    link.download = `REWIND_${safeCode}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("✅ تم تحميل الصفحة الأولى بنجاح!");
  } catch (err) {
    console.error("PNG export failed:", err);
    showToast("تعذر تصدير الصورة في هذا المتصفح، يمكنك أخذ لقطة شاشة للجريدة.", true);
  } finally {
    swapped.forEach(({ img, src }) => {
      img.src = src;
    });
    dom.downloadPngBtn.disabled = false;
    dom.downloadPngBtn.innerHTML = prevText;
  }
});

dom.replayBtn.addEventListener("click", () => {
  const startBtn = document.getElementById("startBtn");
  if (startBtn) startBtn.disabled = false;
  dom.breakingNewsOverlay.classList.add("hidden");
  dom.breakingNewsOverlay.classList.remove("is-fading-out");
  dom.cinematicIntroOverlay.classList.add("hidden");
  resetCinematicIntroDOM("", "");
  updateHUD({
    time: "05:00 PM",
    stability: 0,
    liveState: "is-lost",
    liveLabel: "LIVE — SIGNAL LOST",
  });
  dom.hudCode.textContent = "RWD----";
  initSplash();
  switchScreen("splash");
});

// Boot
initSplash();
