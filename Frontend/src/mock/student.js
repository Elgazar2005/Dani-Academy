// Sample data for the student app. Replace with the api/hooks once the backend exists.
// Every field here is an example, not real data. See "Data we need from Eng. Daniel" in STUDENT-START.md.
import { addDays, startOfDay, subDays } from "date-fns";

const today = startOfDay(new Date());

export const student = {
  id: "stu-001",
  name: "Omar",
  center: "Center 01",
  group: "B",
};

export const streak = {
  current: 5,
  best: 12,
  freezes: 1,
  questionsToday: 3,
  minutesToday: 5,
  coinsToday: 24,
};

// Last 7 days ending today. Days inside the current streak are done.
export function makeWeek(current = streak.current) {
  return Array.from({ length: 7 }, (_, i) => {
    const offset = 6 - i;
    const date = subDays(today, offset);
    if (offset === 0) return { date, state: "today" };
    return { date, state: offset <= current ? "done" : "missed" };
  });
}

export const wallet = {
  balanceEgp: 85,
  coins: 340,
  lastTopUp: subDays(today, 22),
  rank: 9,
  rankChange: 2,
  attended: 11,
  totalClasses: 12,
  nextClass: addDays(today, 5),
};

export const newLesson = {
  id: "3-2",
  chapter: 3,
  topic: "Web Applications",
  title: "Lesson 3.2",
  subtitle: "Web app communication",
  duration: "1h 25m",
  parts: 3,
  priceEgp: 120,
  uploadedAt: subDays(today, 6),
  centerClass: addDays(today, 5),
};

export const continueWatching = {
  id: "2-2",
  title: "Lesson 2.2: Network security",
  chapter: 2,
  topic: "Cybersecurity",
  minutesLeft: 38,
  progress: 60,
  unlockedUntil: addDays(today, 4),
};

export const upcomingExam = {
  id: "ch2",
  title: "Chapter 2 exam",
  opensAt: addDays(today, 2),
  minutes: 40,
  mistakesToFix: 4,
};

export const latestResults = [
  { id: "r1", title: "Lesson quiz 2.1", kind: "lessonQuiz", date: subDays(today, 22), score: 7, total: 8 },
  { id: "r2", title: "Chapter 1 exam", kind: "chapterExam", date: subDays(today, 25), score: 42, total: 50 },
  { id: "r3", title: "Homework 2.1", kind: "homework", date: subDays(today, 27), score: 9, total: 10 },
];

export const announcements = [
  { id: "a1", title: "Chapter 2 exam opens Thursday at 7 PM", audience: "all", at: subDays(today, 0) },
  { id: "a2", title: "Group B moves to 5 PM next Saturday", audience: "group", at: subDays(today, 1) },
];

// Assumption: coins per correct answer. Confirm with Eng. Daniel.
export const dailyRules = { coinsPerCorrect: 8, minutes: 5 };

// Question text comes from the question bank (API later). Arabic versions can be added as `ar` fields.
export const dailyQuestions = [
  {
    id: "d1",
    chapter: "Cybersecurity",
    prompt: "Which password is the strongest?",
    options: ["omar2009", "Password1", "T7#kq!9vLm2$", "qwerty123"],
    answer: 2,
    explanation: "Length and a mix of letters, numbers and symbols make a password hard to guess. The others use names, dates or common patterns.",
  },
  {
    id: "d2",
    chapter: "Web Applications",
    prompt: "Which HTTP method should a login form use so the password does not appear in the URL?",
    options: ["GET", "POST", "HEAD", "DELETE"],
    answer: 1,
    explanation: "POST sends the data in the request body. GET puts it in the URL, where it can be saved in history and logs.",
  },
  {
    id: "d3",
    chapter: "Web Design and Media",
    prompt: "What does this CSS do?",
    code: "p {\n  color: red;\n}",
    options: ["Makes every paragraph red", "Makes the first paragraph red", "Makes every heading red", "Adds a red border"],
    answer: 0,
    explanation: "The selector p matches every paragraph element, and color sets the text colour.",
  },
];

export const chapters = [
  { id: 1, topic: "IT and Society" },
  { id: 2, topic: "Cybersecurity" },
  { id: 3, topic: "Web Applications" },
  { id: 4, topic: "Web Design and Media" },
];

// state: "locked" | "unlocked" | "watched". videoId stays null until Eng. Daniel sends the unlisted YouTube links.
const resourcesFor = () => [
  { id: "slides", title: "Lesson slides", type: "slides", url: null },
  { id: "sheet", title: "Practice sheet", type: "pdf", url: null },
];
export const lessons = [
  { id: "1-1", chapter: 1, title: "Lesson 1.1", subtitle: "Technology and daily life", duration: "58m", parts: 2, priceEgp: 100, state: "watched", progress: 100, minutesLeft: 0, unlockedUntil: null, videoId: null, resources: resourcesFor() },
  { id: "1-2", chapter: 1, title: "Lesson 1.2", subtitle: "Digital footprint and privacy", duration: "1h 02m", parts: 2, priceEgp: 100, state: "watched", progress: 100, minutesLeft: 0, unlockedUntil: null, videoId: null, resources: resourcesFor() },
  { id: "2-1", chapter: 2, title: "Lesson 2.1", subtitle: "Threats and attacks", duration: "1h 10m", parts: 3, priceEgp: 110, state: "watched", progress: 100, minutesLeft: 0, unlockedUntil: null, videoId: null, resources: resourcesFor() },
  { id: "2-2", chapter: 2, title: "Lesson 2.2", subtitle: "Network security", duration: "1h 35m", parts: 3, priceEgp: 110, state: "unlocked", progress: 60, minutesLeft: 38, unlockedUntil: addDays(today, 4), videoId: null, resources: resourcesFor() },
  { id: "3-1", chapter: 3, title: "Lesson 3.1", subtitle: "How the web works", duration: "1h 15m", parts: 3, priceEgp: 120, state: "locked", progress: 0, minutesLeft: 75, unlockedUntil: null, videoId: null, resources: resourcesFor() },
  { id: "3-2", chapter: 3, title: "Lesson 3.2", subtitle: "Web app communication", duration: "1h 25m", parts: 3, priceEgp: 120, state: "locked", progress: 0, minutesLeft: 85, unlockedUntil: null, videoId: null, resources: resourcesFor() },
  { id: "4-1", chapter: 4, title: "Lesson 4.1", subtitle: "HTML and CSS basics", duration: "1h 20m", parts: 3, priceEgp: 120, state: "locked", progress: 0, minutesLeft: 80, unlockedUntil: null, videoId: null, resources: resourcesFor() },
];

// Sample code for the mock redeem flow. Real codes are printed and checked by the backend.
export const sampleCodes = { "DAN-DEMO-0001": { lessonId: "3-2" } };

export const examQuestions = [
  ...dailyQuestions,
  {
    id: "e4",
    chapter: "IT and Society",
    prompt: "Which of these is part of your digital footprint?",
    options: ["A photo you post online", "A password you never share", "A file deleted from your phone", "A calculator app"],
    answer: 0,
    explanation: "Anything you post or do online can be traced back to you, even if you delete it later.",
  },
  {
    id: "e5",
    chapter: "Web Applications",
    prompt: "In the client-server model, what does the server do?",
    options: ["Shows the page on your screen", "Responds to requests from clients", "Stores only your browser history", "Draws the page layout"],
    answer: 1,
    explanation: "The client asks, the server answers. The browser then displays what the server sent.",
  },
];

// status: "open" | "upcoming" | "done"
export const exams = [
  { id: "q22", title: "Lesson quiz 2.2", kind: "lessonQuiz", status: "open", closesAt: addDays(today, 3), minutes: 10, questions: examQuestions.length },
  { id: "ch2", title: "Chapter 2 exam", kind: "chapterExam", status: "upcoming", opensAt: addDays(today, 2), minutes: 40, questions: examQuestions.length },
  { id: "q21", title: "Lesson quiz 2.1", kind: "lessonQuiz", status: "done", date: subDays(today, 22), score: 7, total: 8 },
  { id: "ch1", title: "Chapter 1 exam", kind: "chapterExam", status: "done", date: subDays(today, 25), score: 42, total: 50 },
];

export const grades = [
  { id: "g1", title: "Lesson quiz 2.1", kind: "lessonQuiz", chapter: 2, date: subDays(today, 22), score: 7, total: 8 },
  { id: "g2", title: "Homework 2.1", kind: "homework", chapter: 2, date: subDays(today, 27), score: 9, total: 10 },
  { id: "g3", title: "Chapter 1 exam", kind: "chapterExam", chapter: 1, date: subDays(today, 25), score: 42, total: 50 },
  { id: "g4", title: "Lesson quiz 1.2", kind: "lessonQuiz", chapter: 1, date: subDays(today, 38), score: 5, total: 8 },
  { id: "g5", title: "Homework 1.2", kind: "homework", chapter: 1, date: subDays(today, 40), score: 8, total: 10 },
  { id: "g6", title: "Lesson quiz 1.1", kind: "lessonQuiz", chapter: 1, date: subDays(today, 46), score: 6, total: 8 },
];

export const mistakes = [
  ["d1", 0, 1],
  ["d2", 0, 1],
  ["d3", 1, 2],
  ["e5", 0, 4],
].map(([id, yourAnswer, ago]) => ({
  ...examQuestions.find((q) => q.id === id),
  yourAnswer,
  date: subDays(today, ago),
}));

// 12 weekly classes, newest first. status: "present" | "late" | "absent" | "excused"
const attendanceStatus = ["present", "present", "late", "present", "present", "absent", "present", "present", "present", "present", "present", "present"];
export const attendance = {
  center: "Oxford Abbas",
  sessions: attendanceStatus.map((status, i) => ({ id: `s${i}`, date: subDays(today, 2 + 7 * i), status })),
};

const board = (rows) => rows.map(([name, coins, streakDays], i) => ({ rank: i + 1, name, coins, streak: streakDays }));
export const leaderboard = {
  center: {
    rows: [
      ...board([["Mariam", 520, 14], ["Youssef", 498, 12], ["Nour", 455, 9], ["Karim", 430, 11], ["Salma", 402, 8], ["Hassan", 388, 6], ["Laila", 361, 7], ["Adam", 352, 5]]),
      { rank: 9, name: "Omar", coins: 340, streak: 5, isYou: true },
      { rank: 10, name: "Farida", coins: 331, streak: 4 },
    ],
  },
  all: {
    rows: board([["Ahmed", 1240, 31], ["Sara", 1195, 28], ["Mostafa", 1130, 26], ["Hana", 1088, 25], ["Ali", 1042, 22]]),
    you: { rank: 142, name: "Omar", coins: 340, streak: 5, isYou: true },
  },
};
