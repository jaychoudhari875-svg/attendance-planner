// The main logic of the app. It only does maths: no database, no web requests.

export function calculateAttendance(attended, total, minimum) {
  // Without this check we would divide by zero below.
  if (total === 0) {
    return { percentage: 0, status: "no classes", canMiss: 0, mustAttend: 0 };
  }

  // Percentage rounded to 1 decimal place, for example 83.3
  const percentage = Math.round((attended / total) * 1000) / 10;

  // Zero or more: at or above the minimum. Negative: below the minimum.
  const difference = 100 * attended - minimum * total;

  if (difference >= 0) {
    // Round DOWN: missing even one extra class would break the minimum.
    const canMiss = Math.floor(difference / minimum);
    const status = canMiss === 0 ? "warning" : "safe";
    return { percentage, status, canMiss, mustAttend: 0 };
  }

  // Round UP: attending one class fewer would not be enough.
  const mustAttend = Math.ceil(-difference / (100 - minimum));
  return { percentage, status: "danger", canMiss: 0, mustAttend };
}
