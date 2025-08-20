import { useState } from "react";
import {
  Box,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { AgGridReact } from "ag-grid-react";
import type { ColDef, ICellRendererParams } from "ag-grid-community";
import { useDataContext } from "../../context/DataContext";
import { TPO_DATA } from "../../data/data2";
import axios from "../../config/axiosInstance";
 
const LatestUpdateCell = (params: ICellRendererParams) => {
  const [open, setOpen] = useState(false);
  const [updates, setUpdates] = useState<any[]>([]);
  // const { setError } = useDataContext();
 
  const handleOpen = async () => {
    const pactId = params.data.pactid;
    try {
    //   const allUpdates = TPO_DATA.latestupdate || [];
      const response = await axios.get(`/api/filter/${pactId}/lateststatusupdate/ `);
      const updatedData = response.data;
      const filtered = updatedData.filter((u: any) => u.pactid === pactId);
      setUpdates(filtered);
    } catch (error: any) {
      // setError(error.message);
    }
 
    setOpen(true);
  };
 
  const handleClose = () => setOpen(false);
 
  const latestUpdateCols: ColDef[] = [
    { field: "lastupdatedate", headerName: "Last Update Date", width: 180 },
    {
      field: "lastupdate",
      headerName: "Update",
      flex: 1,
      autoHeight: true,
      cellStyle: { whiteSpace: "normal", lineHeight: "1.5" },
    },
  ];
//  console.log(params)
  return (
    <Box>
      <Box  display="flex" alignItems="center" gap={1}>
        <Typography variant="body2" fontWeight={'bold'} color={`${params.data.lastupdatestatus?.toLowerCase() === "updated" ? "green" : params.data.lastupdatestatus?.toLowerCase() === "completed no update required" ? "#1976d2" : "red"}`}>
          {params.data.lastupdatestatus}
        </Typography>
        <Tooltip title="View latest updates">
          <IconButton size="small" onClick={handleOpen}>
            <InfoOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>
 
      <Dialog open={open} onClose={handleClose} fullWidth maxWidth="lg">
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Typography>
            Latest Updates for{" "}
            <a href={params.data.pacturl}>{params.data.pactid}</a>
          </Typography>
          <IconButton onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>
 
        <DialogContent dividers>
          {updates.length === 0 ? (
            <Typography>No updates found for this project.</Typography>
          ) : (
            <Box
              className="ag-theme-alpine"
              style={{ height: 200, width: "100%" }}
            >
              <AgGridReact
                rowData={updates}
                columnDefs={latestUpdateCols}
                domLayout="autoHeight"
                pagination={false}
              />
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};
 
export default LatestUpdateCell;