import React, { createContext, useCallback, useEffect, useState } from "react";
import { TPO_DATA } from "../data/data2";
import { toast } from "react-toastify";
import axios from "../config/axiosInstance";
import { DATE_OPTIONS } from "../components/topbar/hook/useTopBar.hook";


export interface IDataProviderProps {
  children: React.ReactNode;
}
export interface IDataContextProps {
  data: any[];
  setData: (data: any) => void;
  error: any | null;
  setError: (error: any) => void;
  filter: string;
  setFilter: (filter: string) => void;
  teams: string[];
  setTeams: (teams: string[]) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  hasData: boolean;
  // fetchData: () => Promise<void>
  updateRows: (pactid: string, updatedData: any) => void;
  typeOfDate: string;
  setTypeOfDate: (typeOfDate: string) => void;
  dateRange: { fromDate: Date | null | string; toDate: Date | null | string };
  setDateRange: (dateRange: { fromDate: Date | null | string; toDate: Date | null | string }) => void;
dateRangeLabel: string;
  setDateRangeLabel: (dateRangeLabel: string) => void;
  selectedTeam: string[];
  setSelectedTeam: (selectedTeam: string[]) => void;
}
export const DataContext = createContext<IDataContextProps | undefined>(
  undefined
);

const DataContextProvider = ({ children }: IDataProviderProps) => {
  const [data, setData] = useState<any[]>([]);
  const [error, setError] = useState<any | null>(null);
  const [filter, setFilter] = useState<string>("");
  const [teams, setTeams] = useState<string[]>([]);
const [loading, setLoading] = useState<boolean>(false);
const hasData=Array.isArray(data) && data.length > 0; 
const updateRows = (pactid:string, updatedData:Partial<any>)=>{
  setData((prevData)=>
  prevData.map((item)=>
  item.pactid === pactid ? {...item, ...updatedData} : item
  )
  )
}
const [typeOfDate, setTypeOfDate] = useState<string>(DATE_OPTIONS[0]);
  const [dateRange, setDateRange] = useState<{ fromDate: Date | null | string; toDate: Date | null | string }>({
    fromDate: null,
    toDate: null,
  });
  const [dateRangeLabel, setDateRangeLabel] = useState<string>("Custom");
  const [selectedTeam, setSelectedTeam] = useState<string[]>([]);

  return (
    <DataContext.Provider
      value={{
        loading,
        setLoading,
        data,
        setData,
        error,
        setError,
        filter,
        setFilter,
        teams,
        setTeams,
        hasData,
        updateRows,
        typeOfDate,
        setTypeOfDate,
        dateRange,
        setDateRange,
        dateRangeLabel,
        setDateRangeLabel,
        selectedTeam,
        setSelectedTeam,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export default DataContextProvider;

export const useDataContext = () => {
  const context = React.useContext(DataContext);
  if (!context) {
    throw new Error("useDataContext must be used within a DataContextProvider");
  }
  return context;
};
 