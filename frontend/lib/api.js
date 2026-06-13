const API_URL = process.env.NEXT_PUBLIC_API_URL;

const isJwtLike = (token) => {
  if (typeof token !== "string") return false;
  const value = token.trim();
  if (!value || value === "undefined" || value === "null" || value === "demo-token") return false;
  return value.split(".").length === 3;
};

const authHeaders = (token) => (isJwtLike(token) ? { Authorization: `Bearer ${token.trim()}` } : {});

const parseResponse = async (res) => {
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || "Request failed");
  }
  return res.json();
};

export const api = {
  get: async (path, token) => {
    const res = await fetch(`${API_URL}${path}`, {
      headers: authHeaders(token),
      cache: "no-store",
    });
    return parseResponse(res);
  },
  post: async (path, body, token, isForm = false) => {
    const headers = authHeaders(token);
    if (!isForm) headers["Content-Type"] = "application/json";

    const res = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers,
      body: isForm ? body : JSON.stringify(body),
    });
    return parseResponse(res);
  },
  put: async (path, body, token, isForm = false) => {
    const headers = authHeaders(token);
    if (!isForm) headers["Content-Type"] = "application/json";

    const res = await fetch(`${API_URL}${path}`, {
      method: "PUT",
      headers,
      body: isForm ? body : JSON.stringify(body),
    });
    return parseResponse(res);
  },
  patch: async (path, body, token) => {
    const res = await fetch(`${API_URL}${path}`, {
      method: "PATCH",
      headers: {
        ...authHeaders(token),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    return parseResponse(res);
  },
  delete: async (path, token) => {
    const res = await fetch(`${API_URL}${path}`, {
      method: "DELETE",
      headers: authHeaders(token),
    });
    return parseResponse(res);
  },
};
