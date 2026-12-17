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
