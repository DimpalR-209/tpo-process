import dayjs from "dayjs";

export const buildQuery = (
  dateRange: { fromDate: Date | null | string; toDate: Date | null | string },
  typeOfDate: string,
  selectedTeam: string[]
) => {
  const query = new URLSearchParams();
  const hasDateRange =
    dateRange.fromDate &&
    dateRange.toDate &&
    dayjs(dateRange.fromDate).isValid() &&
    dayjs(dateRange.toDate).isValid();

  if (hasDateRange) {
    const formattedFrom = dayjs(dateRange.fromDate).format("YYYY-MM-DD");
    const formattedTo = dayjs(dateRange.toDate).format("YYYY-MM-DD");
    query.append("from", formattedFrom);
    query.append("to", formattedTo);
    query.append("dateField", typeOfDate.toLowerCase().replace(/\s+/g, ""));
  }

  for (const team of selectedTeam) {
    query.append("teams", team);
  }
console.log(query)
  return query;
};