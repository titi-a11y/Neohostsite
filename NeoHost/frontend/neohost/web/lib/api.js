const API = "http://localhost:3001/api";

export async function api(path, data) {
  const res = await fetch(API + path, {
    method: data ? "POST" : "GET",
    headers: { "Content-Type": "application/json" },
    body: data ? JSON.stringify(data) : null
  });
  return res.json();
}
