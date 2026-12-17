// Student translations. Importing this file registers them on the shared i18n instance.
// When Person A adds a central locales folder, move these two objects there and delete this file.
import i18n from "../i18n";

const en = {
  home: {
    greeting: {
      morning: "Good morning, {{name}}",
      afternoon: "Good afternoon, {{name}}",
      evening: "Good evening, {{name}}",
    },
    subtitle: "A new lesson is up, and today's {{count}} questions are waiting",
    newLesson: {
      badge: "New this week · uploaded {{date}}",
      meta: "Chapter {{chapter}} · {{topic}}",
      parts: "{{count}} parts",
      centerClass: "Center class {{date}}",
      price: "{{amount}} EGP",
      freeNote: "or free when you attend the center class",
      details: "Details",
      unlock: "Unlock lesson",
    },
    streak: {
      title: "{{count}} day streak",
      hint: "Finish today to make it {{next}}",
      todayTitle: "{{count}} questions, about {{minutes}} minutes",
      todayHint: "Up to {{coins}} coins and one more day on your streak",
      best: "Best: {{count}} days",
      freeze: "{{count}} streak freeze ready",
      coins: "+{{count}} coins today",
      start: "Start questions",
    },
    stats: {
      wallet: "Wallet",
      walletAction: "Top up",
      walletNote: "Last top up {{date}}",
      coins: "Coins",
      coinsAction: "Shop",
      coinsNote: "+{{count}} possible today",
      rank: "Rank in {{center}}",
      rankAction: "Board",
      rankNote: "Up {{count}} vs last week",
      attendance: "Classes attended",
      attendanceAction: "View",
      attendanceValue: "{{attended}} of {{total}}",
      attendanceNote: "Next: {{date}}",
    },
    continue: {
      title: "Continue watching",
      left: "{{count}} minutes left",
      resume: "Resume lesson",
      unlockedUntil: "Unlocked until {{date}}",
    },
    exam: {
      title: "Upcoming exam",
      opens: "Opens {{date}} · {{minutes}} minutes",
      fix: "Fix your {{count}} mistakes first",
    },
    results: {
      title: "Latest results",
      seeAll: "See all",
      lessonQuiz: "Lesson quiz",
      chapterExam: "Chapter exam",
      homework: "Homework",
      excellent: "Excellent",
      veryGood: "Very good",
      good: "Good",
      needsWork: "Needs work",
    },
    announcements: {
      title: "Announcements",
      from: "From Eng. Daniel",
    },
  },
};

const ar = {
  home: {
    greeting: {
      morning: "صباح الخير يا {{name}}",
      afternoon: "مساء الخير يا {{name}}",
      evening: "مساء الخير يا {{name}}",
    },
    subtitle: "درس جديد نزل، وأسئلة اليوم ({{count}}) في انتظارك",
    newLesson: {
      badge: "جديد هذا الأسبوع · رُفع {{date}}",
      meta: "الفصل {{chapter}} · {{topic}}",
      parts: "{{count}} أجزاء",
      centerClass: "حصة المركز {{date}}",
      price: "{{amount}} جنيه",
      freeNote: "أو مجاناً لو حضرت حصة المركز",
      details: "التفاصيل",
      unlock: "افتح الدرس",
    },
    streak: {
      title: "سلسلة {{count}} أيام",
      hint: "أكمل اليوم لتصبح {{next}}",
      todayTitle: "{{count}} أسئلة، حوالي {{minutes}} دقائق",
      todayHint: "حتى {{coins}} عملة ويوم إضافي في سلسلتك",
      best: "الأفضل: {{count}} يوم",
      freeze: "تجميد سلسلة واحد جاهز",
      coins: "+{{count}} عملة اليوم",
      start: "ابدأ الأسئلة",
    },
    stats: {
      wallet: "المحفظة",
      walletAction: "اشحن",
      walletNote: "آخر شحن {{date}}",
      coins: "العملات",
      coinsAction: "المتجر",
      coinsNote: "+{{count}} ممكنة اليوم",
      rank: "الترتيب في {{center}}",
      rankAction: "اللوحة",
      rankNote: "ارتفعت {{count}} عن الأسبوع الماضي",
      attendance: "الحصص التي حضرتها",
      attendanceAction: "عرض",
      attendanceValue: "{{attended}} من {{total}}",
      attendanceNote: "التالية: {{date}}",
    },
    continue: {
      title: "أكمل المشاهدة",
      left: "متبقي {{count}} دقيقة",
      resume: "أكمل الدرس",
      unlockedUntil: "مفتوح حتى {{date}}",
    },
    exam: {
      title: "الاختبار القادم",
      opens: "يفتح {{date}} · {{minutes}} دقيقة",
      fix: "صحّح أخطاءك ({{count}}) أولاً",
    },
    results: {
      title: "أحدث النتائج",
      seeAll: "عرض الكل",
      lessonQuiz: "اختبار درس",
      chapterExam: "امتحان فصل",
      homework: "واجب",
      excellent: "ممتاز",
      veryGood: "جيد جداً",
      good: "جيد",
      needsWork: "يحتاج مجهوداً",
    },
    announcements: {
      title: "الإعلانات",
      from: "من م. دانيال",
    },
  },
};

i18n.addResourceBundle("en", "translation", { student: en }, true, true);
i18n.addResourceBundle("ar", "translation", { student: ar }, true, true);
