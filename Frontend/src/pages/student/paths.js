// One place for student URLs. Person A decides the real base path in the router.
const BASE = "/student";

export const studentPath = {
  home: `${BASE}`,
  lessons: `${BASE}/lessons`,
  lesson: (id) => `${BASE}/lessons/${id}`,
  daily: `${BASE}/daily`,
  exams: `${BASE}/exams`,
  exam: (id) => `${BASE}/exams/${id}`,
  grades: `${BASE}/grades`,
  mistakes: `${BASE}/mistakes`,
  attendance: `${BASE}/attendance`,
  leaderboard: `${BASE}/leaderboard`,
  wallet: `${BASE}/profile#wallet`,
  profile: `${BASE}/profile`,
  support: `${BASE}/support`,
};
