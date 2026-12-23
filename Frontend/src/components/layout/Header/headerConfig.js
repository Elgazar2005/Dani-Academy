import { CalendarCheck, QrCode, Bell, Flame } from "lucide-react";

const HEADER_BY_ROLE = {
  public: {
    links: [
      { key: "home", to: "/" },
      { key: "whyDanAcademy", to: "/#contact" },
      { key: "howItWorks", to: "/#howitwork" },
      { key: "centers", to: "/#centers" },
      { key: "faq", to: "/#FAQ" },
    ],
    shortcuts: [],
  },

  student: {
    links: [
      { key: "home", to: "/student" },
      { key: "lessons", to: "/student/lessons" },
      { key: "exams", to: "/student/exams" },
      { key: "grades", to: "/student/grades" },
      { key: "leaderboard", to: "/student/leaderboard" },
      { key: "attendance", to: "/student/attendance" },
    ],
    shortcuts: [
      {
        key: "daily",
        to: "/student/daily",
        icon: CalendarCheck,
      },
      {
        key: "streak",
        to: "/student/streak",
        icon: Flame,
      },
      {
        key: "notifications",
        to: "/student/notifications",
        icon: Bell,
      },
    ],
  },

  parent: {
    links: [
      { key: "overview", to: "/parent" },
      { key: "attendance", to: "/parent/attendance" },
      { key: "grades", to: "/parent/grades" },
    ],
    shortcuts: [
      {
        key: "notifications",
        to: "/parent/notifications",
        icon: Bell,
      },
    ],
  },

  staff: {
    links: [
      { key: "dashboard", to: "/staff" },
      { key: "students", to: "/staff/students" },
      { key: "sessions", to: "/staff/sessions" },
      { key: "content", to: "/staff/content" },
    ],
    shortcuts: [
      {
        key: "scan",
        to: "/staff/scan",
        icon: QrCode,
      },
      {
        key: "notifications",
        to: "/staff/notifications",
        icon: Bell,
      },
    ],
  },

  admin: {
    links: [
      { key: "overview", to: "/admin" },
      { key: "users", to: "/admin/users" },
      { key: "calls", to: "/admin/calls" },
      { key: "settings", to: "/admin/settings" },
    ],
    shortcuts: [
      {
        key: "notifications",
        to: "/admin/notifications",
        icon: Bell,
      },
    ],
  },
};

export default HEADER_BY_ROLE;
