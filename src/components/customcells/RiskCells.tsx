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
import { AgGridReact } from "ag-grid-react";
import type { ColDef, ICellRendererParams } from "ag-grid-community";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import CloseIcon from "@mui/icons-material/Close";
import axios from "../../config/axiosInstance";
import { useDataContext } from "../../context/DataContext";

const RisksCellRenderer = (params: ICellRendererParams) => {
  const [open, setOpen] = useState(false);
  const [riskData, setRiskData] = useState<any[]>([]);

  // const { setError } = useDataContext();

  const handleOpen = async () => {
    const pactId = params.data.pactid;

    try {
      const response = await axios.get(`/api/filter/${pactId}/risks/ `);
      // const data = TPO_DATA.risks; // For testing with static data
      const data = response.data;
      setRiskData(data);
    } catch (error: any) {
      // setError(error.message);
    }

    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const risksColumns: ColDef[] = [
    { field: "risk_id", headerName: "#", width: 80 },
    { field: "risk_description", headerName: "Risk", flex: 2 },
    { field: "impact", headerName: "Impact", flex: 1 },
    { field: "likelihood", headerName: "Likelihood", flex: 1 },
    { field: "mitigation", headerName: "Mitigation Plan", flex: 2 },
  ];
  return (
    <Box>
      <Box display="flex" alignItems="center" gap={1}>
        {params.data.risks}
        <Tooltip title="View risk details">
          <IconButton onClick={handleOpen} size="small">
            <InfoOutlinedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="lg"
        scroll="paper"
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            pr: 1,
          }}
        >
          <Typography>
            
            Risk for{" "}  <span>
            <a href={params.data.pacturl}>{params.data.pactid}</a>
          </span>
            </Typography>
        
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {riskData.length === 0 ? (
            <Typography>No risks found for this project.</Typography>
          ) : (
            <Box
              className="ag-theme-alpine"
              style={{ height: 400, width: "100%" }}
            >
              <AgGridReact
                rowData={riskData}
                columnDefs={risksColumns}
                domLayout="autoHeight"
                pagination
                paginationAutoPageSize
              />
            </Box>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default RisksCellRenderer;
 