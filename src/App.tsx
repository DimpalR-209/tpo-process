import { Box, Typography } from "@mui/material";
import DataContextProvider from "./context/DataContext";
import TopBar from "./components/topbar/TopBar";
import Table from "./components/table/Table";
import { Route, Routes } from "react-router-dom";
import DatePickerComponent from "./components/datepicker/DatePicker";
import { ToastContainer } from "react-toastify";

const App = () => {
  return (
    <DataContextProvider>
     <ToastContainer closeOnClick={true} />
      <Box sx={{ width: "100vw", bgcolor: "#76afddff", minHeight: "100vh" }}>
        <Typography
          sx={{ ml:2, color: "#fff", fontSize: "2rem" }}
          variant="h3"
        >
         TPO Process
        </Typography>
        <Box sx={{ p: 1, gap: 1, display: "flex", flexDirection: "column" }}>
          <TopBar />
          <Table />
        </Box>
      </Box>
    </DataContextProvider>
  );
};

export default App;
