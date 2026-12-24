// Checks the data sent by the user.
// Returns an error message, or null if everything is fine.

export function validateSubject(data) {
  const { name, attended, total, minimum } = data;

  if (typeof name !== "string" || name.trim() === "") {
    return "Subject name is required";
  }
  if (name.trim().length > 50) {
    return "Subject name must be 50 characters or less";
  }
  if (!Number.isInteger(attended) || attended < 0) {
    return "Attended classes must be a whole number, 0 or more";
  }
  if (!Number.isInteger(total) || total < 0) {
    return "Total classes must be a whole number, 0 or more";
  }
  if (total > 1000) {
    return "Total classes must be 1000 or less";
  }
  if (attended > total) {
    return "Attended classes cannot be more than total classes";
  }
  if (!Number.isInteger(minimum) || minimum < 1 || minimum > 99) {
    return "Minimum percentage must be a whole number from 1 to 99";
  }

  return null;
}
