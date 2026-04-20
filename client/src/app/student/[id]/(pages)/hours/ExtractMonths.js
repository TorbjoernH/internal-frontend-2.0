// TEMP FUNCTION FOR EXTRACTING MONTHS FROM WORKDAYS UNTIL BACKEND CREATES API FOR GETTING ALL MONTHS
export function extractMonths(workHours) {
  const monthMap = new Map();

  workHours.forEach(entry => {
    if (!entry.date) return;

    const [yearStr, monthStr] = entry.date.split("-");
    const year = parseInt(yearStr, 10);
    const month = parseInt(monthStr, 10) - 1;

    const key = `${year}-${month}`;

    if (!monthMap.has(key)) {
      monthMap.set(key, {
        month,
        year,
        status: "Udbetalt"
      });
    }
  });

  // Convert to array and sort by year + month
  const result = Array.from(monthMap.values()).sort((a, b) => {
    if (a.year !== b.year) return a.year - b.year;
    return a.month - b.month;
  });
  
  return result;
}