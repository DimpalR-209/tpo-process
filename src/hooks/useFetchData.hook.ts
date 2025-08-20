import { useCallback } from "react";
import { toast } from "react-toastify";
import { useDataContext } from "../context/DataContext";
import { TPO_DATA } from "../data/data2";
import axios from "../config/axiosInstance";

export const useFetchData = () => {
  const { setLoading, setError, setData, setTeams } = useDataContext();

  return useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // const response = await axios.get("api/pactdetails");
      // const data = response.data;
      alert("Calllled")
      const data = TPO_DATA.projects_details;
      const sortData = data.sort((a: any, b: any) => Number(b?.isfavourite) - Number(a?.isfavourite));

      if (Array.isArray(data) && data.length > 0) {
        setData(sortData);
        toast.success("Data fetched successfully!");

        const uniqueTeams: string[] = Array.from(
          new Set(
            data
              .map((item: any) => item.primaryteamname)
              .filter((name: string | undefined | null) => !!name)
          )
        );

        setTeams(uniqueTeams);
      } else {
        setData([]);
        setError("No data available");
        toast.warning("No data found");
      }
    } catch (error: any) {
      console.error("Error fetching data:", error);
      setError(error.message || "Unknown error");
      setData([]);
      toast.error("Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, [setLoading, setError, setData, setTeams]);


};
