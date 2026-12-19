let accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  accessToken = token;
}

export function getAccessToken() {
  return accessToken;
}

export function authRequest(action: "signup" | "login", username: string, password: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!baseUrl) throw new Error("API 주소가 설정되지 않았습니다.");

  return fetch(`${baseUrl}/api/auth/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
    signal: AbortSignal.timeout(10000),
  });
}

export function getCurrentUser(token: string) {
  return fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/users/me`, {
    headers: { Authorization: `Bearer ${token}` },
    signal: AbortSignal.timeout(10000),
  });
}
