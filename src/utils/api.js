// src/utils/api.js
export const BASE_URL = "https://codeforces.com";

// Without this Codeforces sometimes answers with Russian names, which breaks
// name search and matching problems by name.
const ENGLISH = "lang=en";

export function USER_STATUS(username) {
  return `${BASE_URL}/api/user.status?handle=${username}&${ENGLISH}`;
}

export function GET_SUBMISSIONS_BY_CONTEST(contestId, numberOfSubmissions) {
  return `${BASE_URL}/api/contest.status?contestId=${contestId}&from=1&count=${numberOfSubmissions}`;
}

export function GET_USER_RATINGS(usernames) {
  return `${BASE_URL}/api/user.info?handles=${usernames}`;
}

export function GET_RATING_GRAPH(username) {
  return `${BASE_URL}/api/user.rating?handle=${username}`;
}

export function GET_PROBLEMSET() {
  return `${BASE_URL}/api/problemset.problems?${ENGLISH}`;
}

export function GET_CONTESTS() {
  return `${BASE_URL}/api/contest.list?gym=false&${ENGLISH}`;
}