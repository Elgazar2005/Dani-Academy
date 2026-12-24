import i18n from "../../../i18n";

const en = {
  title: "Dan Academy",
  description: "Your journey to learning programming starts here.",

  quickLinks: "Quick Links",
  home: "Home",
  aboutUs: "About Us",
  howItWorks: "How It Works",
  faq: "FAQ",

  contactUs: "Contact Us",
  email: "Email",
  phone: "Phone",
  learningCenters: "Learning Centers",
  support: "Support",

  followUs: "Follow Us",
  needHelp: "Need Help?",
  helpDescription: "Have questions or need assistance? We are here to help you.",
  getInTouch: "Get in Touch",
  backToTop: "Back to top",

  copyright: "All Rights Reserved.",
};

const ar = {
  title: "دان أكاديمي",
  description: "رحلتك لتعلم البرمجة تبدأ من هنا.",

  quickLinks: "روابط سريعة",
  home: "الرئيسية",
  aboutUs: "من نحن",
  howItWorks: "كيف نعمل؟",
  faq: "الأسئلة الشائعة",

  contactUs: "تواصل معنا",
  email: "البريد الإلكتروني",
  phone: "012 78607115",
  learningCenters: "المراكز التعليمية",
  support: "الدعم الفني",

  followUs: "تابعنا",
  needHelp: "هل تحتاج إلى مساعدة؟",
  helpDescription: "هل لديك أسئلة أو تحتاج إلى مساعدة؟ نحن هنا لمساعدتك.",
  getInTouch: "تواصل معنا",
  backToTop: "العودة إلى الأعلى",

  copyright: "جميع الحقوق محفوظة.",
};

i18n.addResourceBundle("en", "translation", { footer: en }, true, true);
i18n.addResourceBundle("ar", "translation", { footer: ar }, true, true);
