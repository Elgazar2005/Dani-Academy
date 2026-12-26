// Sample data for the student app. Replace with the api/hooks once the backend exists.
// Every value here is an example, not real data. Lesson names, prices and times are placeholders until Eng. Daniel confirms them.
import { addDays, startOfDay, subDays, setHours, setMinutes } from "date-fns";

export const today = startOfDay(new Date());
const at = (d, h, m = 0) => setMinutes(setHours(d, h), m);

export const student = {
  id: "stu-001",
  name: "Omar Khaled",
  firstName: "Omar",
  code: "202701005",
  center: "Center 01",
  group: "B",
  batch: "2027",
  phone: "010 1234 5678",
  email: "omar.khaled@example.com",
  birth: "14 Mar 2010",
  school: "Cairo Language School",
  gov: "Cairo",
  city: "Nasr City",
  parentName: "Khaled Mahmoud",
  parentPhone: "011 9876 5432",
};

export const streak = { best: 12, freezes: 1, questionsToday: 3, minutesToday: 5, coinsToday: 24 };
export const dailyRules = { coinsPerCorrect: 8, minutes: 5, freezePrice: 50 };

export const wallet = { lastTopUp: subDays(today, 22), rank: 9, rankChange: 2, attended: 11, totalClasses: 12, nextClass: at(addDays(today, 5), 16, 30) };

export const chapters = [1, 2, 3, 4];

// rule: "week" | "views" | "life". access: how long it stays open. center: date of the class that unlocks it.
// img: a thumbnail key from assets/student. Lessons without one get a generated cover.
export const lessons = [
  { id: "3-2", ch: 3, num: "3.2", name: "Web app communication", img: "t3", price: 120, dur: "1h 25m", parts: 3, isNew: true, center: at(addDays(today, 5), 16, 30) },
  { id: "2-3", ch: 2, num: "2.3", price: 120, dur: "1h 10m", parts: 3, isNew: true, center: at(addDays(today, 2), 16, 30) },
  { id: "2-2", ch: 2, num: "2.2", name: "Network security", img: "t1", price: 120, dur: "1h 35m", parts: 3, progress: 60, minutesLeft: 38, access: { kind: "until", date: addDays(today, 4) }, via: { kind: "attended", date: subDays(today, 3) }, rule: "week" },
  { id: "R1", ch: 1, num: null, title: "Chapter 1 revision", img: "t4", price: 150, old: 200, rule: "life", dur: "2h 05m", parts: 2, center: "pack" },
  { id: "2-1", ch: 2, num: "2.1", price: 120, dur: "1h 15m", parts: 3, progress: 100, access: { kind: "views", left: 2, of: 3 }, via: { kind: "wallet" }, rule: "views" },
  { id: "1-4", ch: 1, num: "1.4", price: 100, dur: "1h 05m", parts: 3, expired: true, progress: 100 },
  { id: "1-3", ch: 1, num: "1.3", price: 100, dur: "58m", parts: 3, expired: true, progress: 80 },
  { id: "AI", ch: 0, num: null, title: "How AI works", img: "t2", free: true, dur: "42m", parts: 1, progress: 30 },
  { id: "W0", ch: 0, num: null, title: "Welcome to Dan Academy", free: true, dur: "9m", parts: 1 },
];

export const upcomingExam = { id: "ch2", title: "Chapter 2 exam", opensAt: at(addDays(today, 9), 19), minutes: 40, mistakesBase: 4 };

// state: open | soon | done | missed. A real exam has its questions in examQuestions.
export const exams = [
  { id: "q22", title: "Lesson quiz 2.2", ch: 2, q: 5, min: 10, state: "open", until: at(addDays(today, 3), 23, 59), img: "t1" },
  { id: "ch2", title: "Chapter 2 exam", ch: 2, q: 30, min: 40, state: "soon", until: at(addDays(today, 9), 19) },
  { id: "hw21", title: "Homework 2.1", ch: 2, q: 10, min: 20, state: "done", score: "9 / 10" },
  { id: "ch1", title: "Chapter 1 exam", ch: 1, q: 30, min: 40, state: "done", score: "42 / 50", img: "t4" },
  { id: "monthly", title: "Monthly exam · November", ch: 0, q: 40, min: 60, state: "missed", until: subDays(today, 32) },
];

// Question text comes from the question bank (API later). `prompt` may hold `code` between backticks.
export const dailyQuestions = [
  {
    id: "d1",
    chapter: 2,
    prompt: "Which protocol encrypts data between your browser and a website?",
    options: ["HTTP", "HTTPS", "FTP", "SMTP"],
    answer: 1,
    explanation: "HTTPS adds TLS encryption on top of HTTP, so data sent to the site cannot be read on the way.",
  },
  {
    id: "d2",
    chapter: 2,
    prompt: "A firewall mainly protects a network by…",
    options: ["Speeding up downloads", "Filtering incoming and outgoing traffic", "Storing backups", "Encrypting files on disk"],
    answer: 1,
    explanation: "A firewall checks traffic against rules and blocks what is not allowed.",
  },
  {
    id: "d3",
    chapter: 4,
    prompt: 'What does this tag create? `<a href="…">`',
    options: ["An image", "A table", "A link", "A heading"],
    answer: 2,
    explanation: "The anchor tag with an href attribute creates a hyperlink.",
  },
];

export const examQuestions = [
  ...dailyQuestions,
  {
    id: "e4",
    chapter: 1,
    prompt: "Which of these is part of your digital footprint?",
    options: ["A photo you post online", "A password you never share", "A file deleted from your phone", "A calculator app"],
    answer: 0,
    explanation: "Anything you post or do online can be traced back to you, even if you delete it later.",
  },
  {
    id: "e5",
    chapter: 3,
    prompt: "In the client-server model, what does the server do?",
    options: ["Shows the page on your screen", "Responds to requests from clients", "Stores only your browser history", "Draws the page layout"],
    answer: 1,
    explanation: "The client asks, the server answers. The browser then displays what the server sent.",
  },
];

// kind: lessonQuiz | chapterExam | homework | daily
export const grades = [
  { id: "g1", title: "Lesson quiz 2.1", kind: "lessonQuiz", s: 7, m: 8, date: subDays(today, 29) },
  { id: "g2", title: "Chapter 1 exam", kind: "chapterExam", s: 42, m: 50, date: subDays(today, 32) },
  { id: "g3", title: "Homework 2.1", kind: "homework", s: 9, m: 10, date: subDays(today, 34) },
  { id: "g4", title: "Daily questions · week 8", kind: "daily", s: 17, m: 21, date: subDays(today, 34) },
  { id: "g5", title: "Lesson quiz 1.4", kind: "lessonQuiz", s: 5, m: 8, date: subDays(today, 39) },
  { id: "g6", title: "Homework 1.4", kind: "homework", s: 10, m: 10, date: subDays(today, 41) },
  { id: "g7", title: "Lesson quiz 1.3", kind: "lessonQuiz", s: 8, m: 8, date: subDays(today, 46) },
];

export const latestResults = grades.slice(0, 3);

export const announcements = [
  { id: "a1", title: "Chapter 2 exam opens Thursday at 7 PM", where: "all", at: today },
  { id: "a2", title: "Group B moves to 5 PM next Saturday", where: "group", at: subDays(today, 1) },
];

// status: present | late | absent. unlocked: lesson id the scan opened.
export const attendance = [
  { id: "s1", date: at(subDays(today, 3), 16, 30), status: "present", unlocked: "2-2", lesson: "2.2" },
  { id: "s2", date: at(subDays(today, 7), 16, 30), status: "present", unlocked: "2-1", lesson: "2.1" },
  { id: "s3", date: at(subDays(today, 10), 16, 30), status: "late", unlocked: "1-4", lesson: "1.4" },
  { id: "s4", date: at(subDays(today, 14), 16, 30), status: "absent" },
  { id: "s5", date: at(subDays(today, 17), 16, 30), status: "present", unlocked: "1-3", lesson: "1.3" },
];

// Rows are [name, coins, isYou]. Names show as first name and last initial. To be confirmed with Eng. Daniel.
export const leaderboard = {
  center: {
    week: [["Hana E.", 466], ["Youssef A.", 412], ["Adam F.", 401], ["Nour M.", 388], ["Salma H.", 371], ["Laila W.", 366], ["Omar K.", 350, 1]],
    term: [["Hana E.", 3980], ["Adam F.", 3702], ["Nour M.", 3610], ["Youssef A.", 3544], ["Laila W.", 3460], ["Omar K.", 3390, 1], ["Salma H.", 3201]],
    size: 71,
  },
  batch: {
    week: [["Mariam G.", 529], ["Hana E.", 466], ["Ali S.", 451], ["Rana D.", 437], ["Youssef A.", 412], ["Adam F.", 401], ["Omar K.", 350, 1]],
    term: [["Mariam G.", 4310], ["Ali S.", 4122], ["Hana E.", 3980], ["Rana D.", 3871], ["Adam F.", 3702], ["Nour M.", 3610], ["Omar K.", 3390, 1]],
    size: 412,
  },
  rank: { center: { week: 9, term: 6 }, batch: { week: 31, term: 24 } },
};

export const mistakes = [
  { id: 1, ch: 2, q: "Which attack tricks users into giving passwords through a fake website?", yours: "Malware", right: "Phishing", src: "Lesson quiz 2.1", date: subDays(today, 29), why: "Phishing copies a trusted site or message to steal login details." },
  { id: 2, ch: 1, q: "Which of these is an example of e‑government?", yours: "Booking a cinema ticket", right: "Renewing an ID card online", src: "Chapter 1 exam", date: subDays(today, 32), why: "E‑government means public services delivered online by the state." },
  { id: 3, ch: 1, q: "Digital divide means…", yours: "Slow internet speed", right: "Unequal access to technology between groups", src: "Lesson quiz 1.4", date: subDays(today, 39), why: "It describes the gap between people who have access to technology and people who do not." },
  { id: 4, ch: 2, q: "A strong password should…", yours: "Use your birth date", right: "Mix letters, numbers and symbols", src: "Daily questions", date: subDays(today, 35), why: "Personal details are easy to guess. Length and variety make passwords harder to crack." },
];

export const walletHistory = [
  { id: "w1", icon: "play-circle", title: "Lesson 2.1", date: subDays(today, 38), how: "wallet", amount: -120 },
  { id: "w2", icon: "ticket", title: "Code CZ 4821", date: subDays(today, 39), how: "card", amount: 200 },
];

export const tickets = [{ id: "T-1042", cat: "subject", t: "Homework 2.1, question 7", date: subDays(today, 28), st: "answered" }];

// Sample code for the mock redeem flow. Real codes are printed and checked by the backend.
export const sampleCodes = { "DAN-DEMO-0001": { lessonId: "3-2" } };
