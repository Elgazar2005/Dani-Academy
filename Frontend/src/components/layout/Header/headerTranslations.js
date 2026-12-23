import i18n from "../../../i18n";
const en = {
  nav: {
    home: "Home",
    whyDanAcademy: "Why Dan Academy",
    howItWorks: "How It Works",
    centers: "Centers",
    faq: "FAQ",
    lessons: "Lessons",
    daily: "Daily",
    exams: "Exams",
    mistakes: "Mistakes",
    grades: "Grades",
    attendance: "Attendance",
    leaderboard: "Leaderboard",
    profile: "Profile",
    support: "Support",
    overview: "Overview",
    dashboard: "Dashboard",
    scan: "Scan QR Code",
    students: "Students",
    sessions: "Sessions",
    content: "Content",
    questions: "Questions",
    codes: "Codes",
    verify: "Verify",
    announcements: "Announcements",
    tickets: "Tickets",
    users: "Users",
    calls: "Calls",
    import: "Import Data",
    settings: "Settings",
  },

  auth: {
    login: "Login",
    signup: "Sign Up",
    logout: "Logout",
  },

  roles: {
    student: "Student",
    parent: "Parent",
    staff: "Staff",
    admin: "Admin",
  },

  header: {
    openMenu: "Open Menu",
    closeMenu: "Close Menu",
    toggleLanguage: "Change Language",
    toggleTheme: "Change Theme",
  },
};

const ar = {
  nav: {
    home: "الرئيسية",
    whyDanAcademy: "لماذا دان أكاديمي؟",
    howItWorks: "كيف يعمل الموقع؟",
    centers: "السناتر",
    faq: "الأسئلة الشائعة",
    lessons: "الدروس",
    daily: "اليوميات",
    exams: "الامتحانات",
    mistakes: "الأخطاء",
    grades: "الدرجات",
    attendance: "الحضور",
    leaderboard: "لوحة المتصدرين",
    profile: "الملف الشخصي",
    support: "الدعم الفني",
    overview: "نظرة عامة",
    dashboard: "لوحة التحكم",
    scan: "مسح QR Code",
    students: "الطلاب",
    sessions: "الحصص",
    content: "المحتوى",
    questions: "الأسئلة",
    codes: "الأكواد",
    verify: "التحقق",
    announcements: "الإعلانات",
    tickets: "التذاكر",
    users: "المستخدمون",
    calls: "المكالمات",
    import: "استيراد البيانات",
    settings: "الإعدادات",
  },

  auth: {
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    logout: "تسجيل الخروج",
  },

  roles: {
    student: "طالب",
    parent: "ولي أمر",
    staff: "موظف",
    admin: "مدير النظام",
  },

  header: {
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    toggleLanguage: "تغيير اللغة",
    toggleTheme: "تغيير المظهر",
  },
};

i18n.addResourceBundle("en", "translation", en, true, true);
i18n.addResourceBundle("ar", "translation", ar, true, true);
