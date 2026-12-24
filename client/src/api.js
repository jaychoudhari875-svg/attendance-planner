// The only file that talks to the backend.

async function request(url, method = "GET", body) {
  let response;
  try {
    response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Cannot reach the server");
  }

  // If the reply is not JSON (for example, the backend is off), use {}.
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Cannot reach the server");
  }
  return data;
}

export const getSubjects = () => request("/api/subjects");

export const addSubject = (subject) =>
  request("/api/subjects", "POST", subject);

export const editSubject = (id, subject) =>
  request(`/api/subjects/${id}`, "PUT", subject);

export const deleteSubject = (id) => request(`/api/subjects/${id}`, "DELETE");

export const markAttendance = (id, present) =>
  request(`/api/subjects/${id}/attendance`, "POST", { present });
