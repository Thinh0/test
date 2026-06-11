const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:5174/api";

// send login details to the backend and store the jwt when login succeeds
export async function login(
  username,
  password
) {
  const response = await fetch(`${API_BASE_URL}/auth/login`,
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    }
  );

  if (!response.ok) {
    return false;
  }

  const data = await response.json();

  localStorage.setItem("token",data.token);

  return true;
}

// remove the saved token so protected pages treat the user as logged out
export function logout() {
  localStorage.removeItem("token");
}

// check whether a token exists before showing protected frontend pages
export function isAuthenticated() {
  return !!localStorage.getItem("token");
}

// reuse the saved token for authenticated API requests
export function getToken() {
  return localStorage.getItem("token");
}
