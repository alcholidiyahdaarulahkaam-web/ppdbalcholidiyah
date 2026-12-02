/**
 * Calculates the current academic year (Tahun Ajaran) based on the current date.
 * Typically:
 * - If the current month is October or later (month >= 9, where 0-indexed month 9 is October),
 *   it belongs to the upcoming academic year's registration cycle.
 * - Otherwise, it belongs to the current year's registration cycle.
 */
export function getAcademicYearInfo() {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth(); // 0-indexed (0 = Jan, 9 = Oct, 11 = Dec)

  // Standard Indonesian Academic Year starts in July.
  // PPDB for year Y/Y+1 usually starts around October-November of year Y-1, or January of year Y.
  // Let's set the transition point at October (month index 9).
  // If month is October, November, or December, we prepare PPDB for (currentYear + 1) / (currentYear + 2).
  // If month is January to September, we are in PPDB for currentYear / (currentYear + 1).
  const startYear = currentMonth >= 9 ? currentYear + 1 : currentYear;
  const endYear = startYear + 1;

  return {
    startYear,
    endYear,
    formatted: `${startYear}/${endYear}`,
  };
}
