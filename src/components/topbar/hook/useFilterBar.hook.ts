import { useEffect, useState } from "react";
import axios from "../../../config/axiosInstance";
import { useDataContext } from "../../../context/DataContext";
import { toast } from "react-toastify";
import { buildQuery } from "../utils/buildQuery";

export const FILTER_OPTIONS = [
  { name: "Active Risks", option: "risks" },
  { name: "Active Issues", option: "issues" },
  { name: "Overdue Milestone", option: "milestone" },
  { name: "Latest Update", option: "latestupdate" },
  { name: "Delivered", option: "delivered" },
  { name: "Kicked Off", option: "kicked-off" },
  { name: "In Progress", option: "in-progress" },
  { name: "Draft", option: "draft" },
  { name: "On Hold", option: "on-hold" },
  { name: "Delivered On Time", option: "delivered-on-time" },
] as const;

export type FilterOption = (typeof FILTER_OPTIONS)[number]["option"];

export const STATUS_FILTERS: Record<string, (item: any) => boolean> = {
  delivered: (item) =>
    ["complete", "completed"].includes(item.pactstatus?.toLowerCase()),
  "kicked-off": (item) => {
    const status = item.pactstatus?.toLowerCase();
    return !["draft", "on hold", "onhold", "pending"].includes(status);
  },
  "in-progress": (item) =>
    ["in progress", "inprogress"].includes(item.pactstatus?.toLowerCase()),
  draft: (item) => item.pactstatus?.toLowerCase() === "draft",
  "on-hold": (item) => item.pactstatus?.toLowerCase() === "on hold",
  "delivered-on-time": (item) =>
    (item.pactstatus?.toLowerCase() === "complete" ||
      item.pactstatus?.toLowerCase() === "completed") &&
    item.delivery_status?.toLowerCase() === "on time",
};

export const useFilterBar = () => {
  const [currentFilter, setCurrentFilter] = useState<FilterOption | "">("");
  const [noOfDeliveredProjects, setNoOfDeliveredProjects] = useState(0);
  const [noOfLiveProjects, setNoOfLiveProjects] = useState(0);

  const {
    data,
    setData,
    setFilter,
    setError,
    setLoading,
    typeOfDate,
    dateRange,
    selectedTeam,
  } = useDataContext();

  const fetchWithFallback = async (
    fetcher: () => Promise<any>,
    fallback: any[] = []
  ) => {
    try {
      setLoading(true);
      toast.info("Fetching filtered data...");
      const response = await fetcher();
      toast.success("Data fetched successfully!");
      return response.data;
    } catch (error: any) {
      toast.error("Failed to fetch data. Showing previous results.");
      setError(error?.message || "Unknown error");
      return fallback;
    } finally {
      setLoading(false);
    }
  };

  // const fetchAllProjects = () => axios.get("/api/pactdetails");

  const handleReset = async () => {
    setCurrentFilter("");
    setFilter("");
    const url = new URL(window.location.href);
    url.searchParams.delete("filter");
    window.history.pushState({}, "", url);

    const query = buildQuery(dateRange, typeOfDate, selectedTeam);
    const apiUrl = `/api/pactdetails${
      query.toString() ? `?${query.toString()}` : ""
    }`;
    console.log("Apiurl from filter", apiUrl);
    // console.log("filter from filter", filter);
    const defaultData = await fetchWithFallback(() => axios.get(apiUrl));
    setData(defaultData);
  };

  const handleFilterByUI = async (
    option: FilterOption,
    forceReload = false
  ) => {
    const url = new URL(window.location.href);

    if (!forceReload && currentFilter === option) {
      await handleReset();
      return;
    }
    setCurrentFilter(option);
    setFilter(option);
    url.searchParams.set("filter", option);
    window.history.pushState({}, "", url);

    let filteredData: any[] = [];

    // Direct API endpoints
    const directAPIs: Partial<Record<FilterOption, string>> = {
      risks: "/api/risks",
      issues: "/api/issues",
      milestone: "/api/measuresofsuccess",
      latestupdate: "/api/lateststatusupdate",
    };

    if (directAPIs[option]) {
      filteredData = await fetchWithFallback(() =>
        axios.get(directAPIs[option]!)
      );
    } else {
      // Status-based filters from pactdetails
      const query = buildQuery(dateRange, typeOfDate, selectedTeam);
      const apiUrl = `/api/pactdetails${
        query.toString() ? `?${query.toString()}` : ""
      }`;
      console.log("Apiurl", apiUrl);
      console.log("filter", STATUS_FILTERS[option]);
      console.log("filter", option);
      const responseData = await fetchWithFallback(() => axios.get(apiUrl));
      filteredData = responseData.filter(STATUS_FILTERS[option]);
    }
    setData(filteredData);
  };

  // Load filter from URL on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const filterFromUrl = urlParams.get("filter") as FilterOption | null;
    if (filterFromUrl) handleFilterByUI(filterFromUrl);
  }, []);

  // Update counters
  useEffect(() => {
    if (
      ["risks", "issues", "milestone", "latestupdate"].includes(currentFilter)
    ) {
      setNoOfDeliveredProjects(0);
      setNoOfLiveProjects(0);
    } else {
      setNoOfDeliveredProjects(
        data?.filter(STATUS_FILTERS.delivered)?.length || 0
      );
      setNoOfLiveProjects(
        data?.filter(STATUS_FILTERS["in-progress"])?.length || 0
      );
    }
  }, [data, currentFilter]);

  return {
    currentFilter,
    handleFilterByUI,
    handleReset,
    noOfDeliveredProjects,
    noOfLiveProjects,
  };
};

// import { useEffect, useState } from "react";
// import axios from "../../../config/axiosInstance";
// import { useDataContext } from "../../../context/DataContext";
// import { toast } from "react-toastify";
// import dayjs from "dayjs";

// export const FILTER_OPTIONS = [
//   { name: "Active Risks", option: "risks" },
//   { name: "Active Issues", option: "issues" },
//   { name: "Overdue Milestone", option: "milestone" },
//   { name: "Latest Update", option: "latestupdate" },
//   { name: "Delivered", option: "delivered" },
//   { name: "Kicked Off", option: "kicked-off" },
//   { name: "In Progress", option: "in-progress" },
//   { name: "Draft", option: "draft" },
//   { name: "On Hold", option: "on-hold" },
//   { name: "Delivered On Time", option: "delivered-on-time" },
// ] as const;

// export type FilterOption = (typeof FILTER_OPTIONS)[number]["option"];

// export const STATUS_FILTERS: Record<string, (item: any) => boolean> = {
//   delivered: (item) =>
//     ["complete", "completed"].includes(item.pactstatus?.toLowerCase()),
//    "kicked-off": (item) => {
//     const status = item.pactstatus?.toLowerCase();
//     return (
//       ["kickoff", "kicked off"].includes(status) &&
//       !["draft", "on hold","onhold", "pending"].includes(status)
//     );
//   },
//   "in-progress": (item) =>
//     ["in progress", "inprogress"].includes(item.pactstatus?.toLowerCase()),
//   draft: (item) => item.pactstatus?.toLowerCase() === "draft",
//   "on-hold": (item) => item.pactstatus?.toLowerCase() === "on hold",
//   "delivered-on-time": (item) =>
//     item.delivery_status?.toLowerCase() === "on time",
// };

// export const useFilterBar = () => {
//   const [currentFilter, setCurrentFilter] = useState<FilterOption | "">("");
//   const [noOfDeliveredProjects, setNoOfDeliveredProjects] = useState(0);
//   const [noOfLiveProjects, setNoOfLiveProjects] = useState(0);

//   const { data, setData, setFilter, setError, setLoading,typeOfDate, dateRange, selectedTeam } = useDataContext();

//   const fetchWithFallback = async (
//     fetcher: () => Promise<any>,
//     fallback: any[] = []
//   ) => {
//     try {
//       setLoading(true);
//       toast.info("Fetching filtered data...");
//       const response = await fetcher();
//       toast.success("Data fetched successfully!");
//       return response.data;
//     } catch (error: any) {
//       toast.error("Failed to fetch data. Showing previous results.");
//       setError(error?.message || "Unknown error");
//       return fallback;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const buildQuery = () => {
//     const query = new URLSearchParams();
//     const hasDateRange = dateRange.fromDate && dateRange.toDate && dayjs(dateRange.fromDate).isValid() && dayjs(dateRange.toDate).isValid();
//     if (hasDateRange) {
//       const formattedFrom = dayjs(dateRange.fromDate).format("YYYY-MM-DD");
//       const formattedTo = dayjs(dateRange.toDate).format("YYYY-MM-DD");
//       query.append("from", formattedFrom);
//       query.append("to", formattedTo);
//       query.append("dateField", typeOfDate.toLowerCase().replace(/\s+/g, ""));
//     }
//     for (const team of selectedTeam) {
//       query.append("teams", team);
//     }
//     return query;
//   };
//   const fetchAllProjects = () => axios.get("/api/pactdetails");

//   const handleReset = async () => {
//     setCurrentFilter("");
//     setFilter("");
//     const url = new URL(window.location.href);
//     url.searchParams.delete("filter");
//     window.history.pushState({}, "", url);

//     const query = buildQuery();
//     const apiUrl = `/api/pactdetails${query.toString() ? `?${query.toString()}` : ''}`;
//     const defaultData = await fetchWithFallback(() => axios.get(apiUrl));
//     setData(defaultData);
//     // const defaultData = await fetchWithFallback(fetchAllProjects);
//     // setData(defaultData);
//   };

//   const handleFilterByUI = async (option: FilterOption, forceReload = false) => {
//     const url = new URL(window.location.href);

//     if (!forceReload && currentFilter === option) {
//       await handleReset();
//       return;
//     }

//     setCurrentFilter(option);
//     setFilter(option);
//     url.searchParams.set("filter", option);
//     window.history.pushState({}, "", url);

//     let filteredData: any[] = [];

//     // Direct API endpoints
//     const directAPIs: Partial<Record<FilterOption, string>> = {
//       risks: "/api/risks",
//       issues: "/api/issues",
//       milestone: "/api/measuresofsuccess",
//       latestupdate: "/api/lateststatusupdate",
//     };

//     if (directAPIs[option]) {
//       filteredData = await fetchWithFallback(() =>
//         axios.get(directAPIs[option]!)
//       );
//     } else {
//       // Status-based filters from pactdetails
//       const allProjects = await fetchWithFallback(fetchAllProjects);
//       filteredData = allProjects.filter(STATUS_FILTERS[option]);
//     }

//     setData(filteredData);
//   };

//   // Load filter from URL on mount
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const filterFromUrl = urlParams.get("filter") as FilterOption | null;
//     if (filterFromUrl) handleFilterByUI(filterFromUrl);
//   }, []);

//   // Update counters
//   useEffect(() => {
//     if (["risks", "issues", "milestone", "latestupdate"].includes(currentFilter))
//     {
//       setNoOfDeliveredProjects(0);
//       setNoOfLiveProjects(0);
//     } else {
//       setNoOfDeliveredProjects(
//         data?.filter(STATUS_FILTERS.delivered)?.length || 0
//       );
//       setNoOfLiveProjects(
//         data?.filter(STATUS_FILTERS["in-progress"])?.length || 0
//       );
//     }
//   }, [data, currentFilter]);

//   return {
//     currentFilter,
//     handleFilterByUI,
//     handleReset,
//     noOfDeliveredProjects,
//     noOfLiveProjects,
//   };
// };

// import { useEffect, useState } from "react";
// import axios from "../../../config/axiosInstance";
// import { useDataContext } from "../../../context/DataContext";
// import { toast } from "react-toastify";

// export const FILTER_OPTIONS = [
//   { name: "Active Risks", option: "risks" },
//   { name: "Active Issues", option: "issues" },
//   { name: "Overdue Milestone", option: "milestone" },
//   { name: "Latest Update", option: "latestupdate" },
//   { name: "Delivered", option: "delivered" },
//   { name: "Kicked Off", option: "kicked-off" },
//   { name: "In Progress", option: "in-progress" },
//   { name: "Draft", option: "draft" },
//   { name: "On Hold", option: "on-hold" },
//   { name: "Delivered On Time", option: "delivered-on-time" },
// ] as const;

// export type FilterOption = (typeof FILTER_OPTIONS)[number]["option"];

// export const useFilterBar = () => {
//   const [currentFilter, setCurrentFilter] = useState<FilterOption | "">("");
//   const [noOfDeliveredProjects, setNoOfDeliveredProjects] = useState(0);
//   const [noOfLiveProjects, setNoOfLiveProjects] = useState(0);

//   const { data, setData, setFilter, setError, setLoading } = useDataContext();

//   const fetchWithFallback = async (
//     fetcher: () => Promise<any>,
//     fallback: any[] = [],
//     successMsg = "Data fetched successfully!",
//     errorMsg = "Failed to fetch data. Showing previous results."
//   ) => {
//     try {
//       setLoading(true);
//       toast.info("Fetching filtered data...");
//       const response = await fetcher();
//       toast.success(successMsg);
//       return response.data;
//     } catch (error: any) {
//       toast.error(errorMsg);
//       setError(error?.message || "Unknown error");
//       return fallback;
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleReset = async () => {
//     setCurrentFilter("");
//     setFilter("");
//     const url = new URL(window.location.href);
//     url.searchParams.delete("filter");
//     window.history.pushState({}, "", url);

//     const data = await fetchWithFallback(
//       () => axios.get("/api/pactdetails"),
//       [],
//       "Data fetched successfully!",
//       "Failed to fetch default data."
//     );
//     setData(data);
//   };

//   const handleFilterByUI = async (
//     option: FilterOption,
//     forceReload = false
//   ) => {
//     const url = new URL(window.location.href);

//     if (!forceReload && currentFilter === option) {
//       await handleReset();
//       return;
//     }

//     setCurrentFilter(option);
//     setFilter(option);
//     url.searchParams.set("filter", option);
//     window.history.pushState({}, "", url);

//     const fetchMap: Record<FilterOption, () => Promise<{ data: any[] }>> = {
//       risks: () => axios.get("/api/risks"),
//       issues: () => axios.get("/api/issues"),
//       milestone: () => axios.get("/api/measuresofsuccess"),
//       latestupdate: () => axios.get("/api/lateststatusupdate"),
//       delivered: async () => {
//         const response = await axios.get("/api/pactdetails");
//         return {
//           data: response.data.filter(
//             (item: any) =>
//               item.pactstatus?.toLowerCase() === "complete" ||
//               item.pactstatus?.toLowerCase() === "completed"
//           ),
//         };
//       },
//       "kicked-off": async () => {
//         const response = await axios.get("/api/pactdetails");
//         return {
//           data: response.data.filter(
//             (item: any) =>
//               item.pactstatus?.toLowerCase() === "kickoff" ||
//               item.pactstatus?.toLowerCase() === "kicked off"
//           ),
//         };
//       },
//       "in-progress":async ()=>{
//         const response = await axios.get("/api/pactdetails");
//         return {
//           data: response.data.filter(
//             (item: any) =>
//               item.pactstatus?.toLowerCase() === "in progress" ||
//               item.pactstatus?.toLowerCase() === "inprogress"
//           ),
//         };
//       },
//       "draft":async ()=>{
//         const response = await axios.get("/api/pactdetails");
//         return {
//           data: response.data.filter(
//             (item: any) =>
//               item.pactstatus?.toLowerCase() === "draft"
//           ),
//         };
//       },
//       "on-hold": async () => {
//         const response = await axios.get("/api/pactdetails");
//         return {
//           data: response.data.filter(
//             (item: any) =>
//               item.pactstatus?.toLowerCase() === "on hold"
//           ),
//         };
//       },
//       "delivered-on-time": async () => {
//         const response = await axios.get("/api/pactdetails");
//         return {
//           data: response.data.filter(
//             (item: any) => item.delivery_status?.toLowerCase() === "on time"
//           ),
//         };
//       },
//     };

//     if (!fetchMap[option]) {
//       toast.error("Invalid filter option.");
//       return;
//     }

//     const filteredData = await fetchWithFallback(
//       fetchMap[option],
//       [],
//       "Data fetched successfully!",
//       "Failed to fetch filtered data."
//     );
//     setData(filteredData);
//   };

//   // Load filter from URL on first mount
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     const filterFromUrl = urlParams.get("filter") as FilterOption | null;
//     if (filterFromUrl) {
//       handleFilterByUI(filterFromUrl);
//     }
//   }, []);

//   // Update project counters
//   useEffect(() => {
//     if (
//       ["risks", "issues", "milestone", "latestupdate"].includes(currentFilter!)
//     ) {
//       setNoOfDeliveredProjects(0);
//       setNoOfLiveProjects(0);
//       return;
//     }

//     setNoOfDeliveredProjects(
//       data?.filter(
//         (item: any) =>
//           item.pactstatus?.toLowerCase() === "complete" ||
//           item.pactstatus?.toLowerCase() === "completed"
//       )?.length || 0
//     );

//     setNoOfLiveProjects(
//       data?.filter(
//         (item: any) => item.pactstatus?.toLowerCase() === "in progress"
//       )?.length || 0
//     );
//   }, [data, currentFilter]);

//   return {
//     currentFilter,
//     handleFilterByUI,
//     handleReset,
//     noOfDeliveredProjects,
//     noOfLiveProjects,
//   };
// };
