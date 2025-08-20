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
import axios from "../../config/axiosInstance"
import { useDataContext } from "../../context/DataContext";
import { StatusCell } from "../table/TableCells";

const IssueCells = (params: ICellRendererParams) => {
  const [open, setOpen] = useState(false);
  const [issues, setIssues] = useState<any[]>([]);
  // const { setError } = useDataContext();

  // console.log("Issuecell", params.data);

  const handleOpen = async () => {
    const pactId = params.data.pactid;
    console.log(pactId);

    try {
      const response = await axios.get(`/api/filter/${pactId}/issue/ `);
      const data = response.data;
      console.log(data);
      setIssues(data);
    } catch (error: any) {
      // setError(error.message);
    }

    setOpen((prev) => !prev);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const issuesColumns: ColDef[] = [
    { field: "issue_id", headerName: "#", width: 80 },
    { field: "issue_description", headerName: "Issue", flex: 2 },
    { field: "impact", headerName: "Impact", flex: 1 },
    { field: "status", headerName: "Status", flex: 1, cellRenderer:StatusCell },
    { field: "resolution_plan", headerName: "Resolution Plan", flex: 2 },
  ];

  return (
    <Box>
      <Box display="flex" alignItems="center" gap={1}>
        {params.value}
        <Tooltip title="View issue details">
          <IconButton size="small" onClick={handleOpen}>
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
            Issue for{" "}
            <span>
              <a href={params.data.pacturl}>{params.data.pactid}</a>
            </span>
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {issues.length === 0 ? (
            <Typography>No issues found for this project.</Typography>
          ) : (
            <Box
              className="ag-theme-alpine"
              style={{ height: 400, width: "100%" }}
            >
              <AgGridReact
                rowData={issues}
                columnDefs={issuesColumns}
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

export default IssueCells;
