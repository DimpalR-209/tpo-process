export const getNoDataMessage = (filter: string, hasData: boolean): string => {
  if (!hasData) {
    if (filter) {
      return `No data available for the "${filter}" filter.`;
    }
    return "No project data is currently available.";
  }
  return "";
};