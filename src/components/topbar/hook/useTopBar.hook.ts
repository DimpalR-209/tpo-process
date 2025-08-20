import { toast } from "react-toastify";
import { useDataContext } from "../../../context/DataContext";
import axios from "../../../config/axiosInstance";
import { STATUS_FILTERS } from "./useFilterBar.hook";
import { buildQuery } from "../utils/buildQuery";

export const DATE_OPTIONS = ["Start Date", "Due Date"];

export const useTopBarFilter = () => {

  const { typeOfDate,
    setTypeOfDate,
    dateRange,
    setDateRange,
    dateRangeLabel,
    setDateRangeLabel,
    selectedTeam,
    setSelectedTeam,
    setData,
    teams,
    setLoading,
    filter, } = useDataContext();

  const resetFilters = () => {
    setTypeOfDate(DATE_OPTIONS[0]);
    setDateRange({ fromDate: null, toDate: null });
    setDateRangeLabel("Custom");
    setSelectedTeam([]);
  };

  const clearFilter = async () => {
    resetFilters();
    try {
      setLoading(true);
      const response = await axios.get("/api/pactdetails");
      let newData = response.data;
      console.log("filter array from topbar", STATUS_FILTERS[filter]);
      console.log("filter from topbar", filter);
      if (filter && STATUS_FILTERS[filter]) {
        newData = newData.filter(STATUS_FILTERS[filter]);
      }
      setData(newData);
      toast.success("Data fetched successfully!");
    } catch (error) {
      setData([]);
      toast.error("Failed to fetch data. Showing previous results.");
      console.error("Error fetching filtered data:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterByTeamNameDate = async () => {

    const query = buildQuery(dateRange, typeOfDate, selectedTeam);

    if (query.toString() === "" && !filter) {
      toast.error("Please select at least one filter (Date, Team, or Status).");
        try {
        setLoading(true);
        toast.info("Fetching filtered data...");
        const response = await axios.get(`/api/pactdetails`);
        setData(response.data);
        toast.success("All Data fetched successfully!");
      } catch (error) {
        setData([]);
        toast.error("Failed to fetch data. Showing previous results.");
        console.error("Error fetching filtered data:", error);
      } finally {
        setLoading(false);
      }
      return;
    }
    
    try {
      setLoading(true);
      toast.info("Fetching filtered data...");
      const apiUrl = `/api/pactdetails${query.toString() ? `?${query.toString()}` : ""}`;
        console.log("Apiurl from topbar ", apiUrl);
        console.log("filter from topbar", filter);
      console.log("filter array from topbar", STATUS_FILTERS[filter]);
      const response = await axios.get(apiUrl);
      let newData = response.data;
      if (filter && STATUS_FILTERS[filter]) {
        newData = newData.filter(STATUS_FILTERS[filter]);
      }
      setData(newData);
      toast.success("Data fetched successfully!");
    } catch (error) {
      setData([]);
      toast.error("Failed to fetch data. Showing previous results.");
      console.error("Error fetching filtered data:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    typeOfDate,
    setTypeOfDate,
    dateRange,
    setDateRange,
    dateRangeLabel,
    setDateRangeLabel,
    selectedTeam,
    setSelectedTeam,
    filterByTeamNameDate,
    clearFilter,
    filter,
    teams,
  };
};

 

// import { useState } from "react";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";
// import { useDataContext } from "../../../context/DataContext";
// import axios from "../../../config/axiosInstance";

// export const DATE_OPTIONS = ["Start Date", "Due Date"];

// import { STATUS_FILTERS } from "../hook/useFilterBar.hook";

// export const useTopBarFilter = () => {
//   // const [typeOfDate, setTypeOfDate] = useState<string>(DATE_OPTIONS[0]);
//   // const [dateRange, setDateRange] = useState<{ fromDate: Date | null | string; toDate: Date | null | string }>({
//   //   fromDate: null,
//   //   toDate: null,
//   // });
//   // const [dateRangeLabel, setDateRangeLabel] = useState<string>("Custom");
//   // const [selectedTeam, setSelectedTeam] = useState<string[]>([]);

//   const {
//     data,
//     setData,
//     teams,
//     setLoading,
//     filter,
//     typeOfDate,
//     setTypeOfDate,
//     dateRange,
//     setDateRange,
//     dateRangeLabel,
//     setDateRangeLabel,
//     selectedTeam,
//     setSelectedTeam,
//   } = useDataContext();

//   const resetFilters = () => {
//     setTypeOfDate(DATE_OPTIONS[0]);
//     setDateRange({ fromDate: null, toDate: null });
//     setDateRangeLabel("Custom");
//     setSelectedTeam([]);
//   };

//   const clearFilter = async () => {
//     resetFilters();

//     try {
//       setLoading(true);

//       const response = await axios.get(`/api/pactdetails`);
//       let newData = response.data;
//       if (filter && STATUS_FILTERS[filter]) {
//         newData = newData.filter(STATUS_FILTERS[filter]);
//       }
//       setData(newData);
//       toast.success("Data fetched successfully!");
//     } catch (error) {
//       setData([]);
//       toast.error("Failed to fetch data. Showing previous results.");
//       console.error("Error fetching filtered data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const filterByTeamNameDate = async () => {
//     const formattedFrom = dayjs(dateRange.fromDate).format("YYYY-MM-DD");
//     const formattedTo = dayjs(dateRange.toDate).format("YYYY-MM-DD");
//     const clonedData = structuredClone(data);

//     const hasDateRange =
//       dateRange.fromDate &&
//       dateRange.toDate &&
//       formattedFrom !== "Invalid Date" &&
//       formattedTo !== "Invalid Date";
//     const hasTeamFilter = selectedTeam.length > 0;

//     // if (hasDateRange && !typeOfDate) {
//     //   toast.error("Please select a Date Type.");
//     //   return;
//     // }

//     // if (!hasDateRange && typeOfDate) {
//     //   toast.error("Please select a start date and end date.");

//     //   return;
//     // }

//     if (!hasDateRange && !hasTeamFilter) {
//       toast.error("Please select at least one filter (Date or Team).");

//       try {
//         setLoading(true);
//         toast.info("Fetching filtered data...");
//         const response = await axios.get(`/api/pactdetails`);
//         let newData = response.data;
//         if (filter && STATUS_FILTERS[filter]) {
//           newData = newData.filter(STATUS_FILTERS[filter]);
//         }
//         setData(newData);
//         toast.success("All Data fetched successfully!");
//       } catch (error) {
//         setData(clonedData);
//         toast.error("Failed to fetch data. Showing previous results.");
//         console.error("Error fetching filtered data:", error);
//       } finally {
//         setLoading(false);
//       }
//       return;
//     }

//     const query = new URLSearchParams();

//     if (hasDateRange) {
//       query.append("from", formattedFrom);
//       query.append("to", formattedTo);
//       query.append("dateField", typeOfDate.toLowerCase().replace(/\s+/g, ""));
//     }

//     for (const team of selectedTeam) {
//       query.append("teams", team);
//     }

//     try {
//       setLoading(true);
//       toast.info("Fetching filtered data...");
//       const response = await axios.get(`/api/pactdetails?${query.toString()}`);
//       let newData = response.data;
//       if (filter && STATUS_FILTERS[filter]) {
//         newData = newData.filter(STATUS_FILTERS[filter]);
//       }
//       setData(newData);
//       toast.success("Data fetched successfully!");
//     } catch (error) {
//       setData(clonedData);
//       toast.error("Failed to fetch data. Showing previous results.");
//       console.error("Error fetching filtered data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return {
//     typeOfDate,
//     setTypeOfDate,
//     dateRange,
//     setDateRange,
//     dateRangeLabel,
//     setDateRangeLabel,
//     selectedTeam,
//     setSelectedTeam,
//     filterByTeamNameDate,
//     clearFilter,
//     filter,
//     teams,
//   };
// };
