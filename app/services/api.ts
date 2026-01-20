const API_URL = "http://localhost:5062"; // adjust if needed

export async function authenticate(
  username: string,
  password: string
): Promise<boolean> {
  const response = await fetch(`${API_URL}/authenticate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) return false;

  // store basic auth token
  const token = btoa(`${username}:${password}`);
  localStorage.setItem("auth", token);

  return true;
}

export async function uploadDex(file: File): Promise<void> {
  const token = localStorage.getItem("auth");
  if (!token) throw new Error("Not authenticated");

  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/dex`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error("DEX upload failed");
  }
}
