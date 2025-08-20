import { AgGridReact } from "ag-grid-react";
import { useEffect } from "react";
import { Alert, Box, Typography } from "@mui/material";
import { useDataContext } from "../../context/DataContext";
import Loader from "../loader/Loader";
import { getNoDataMessage } from "../../utils/NodataMessage";
import { copyPopup } from "../../utils/copyPopup";
import { useFetchData } from "../../hooks/useFetchData.hook";
import { useColumns } from "./hook/useColumns.hook";
import { useRows } from "./hook/useRows.hook";
import type { FilterOption } from "../../components/topbar/hook/useFilterBar.hook";

const Table = () => {
  const { data, filter, loading, hasData } = useDataContext();
  const fetchData = useFetchData()
  const columnDefs = useColumns(filter);
  const rowData = useRows(data, filter);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const filterFromUrl = urlParams.get("filter") as FilterOption | null;
    if (!filterFromUrl) {
      fetchData();
    }
  }, [fetchData]);

 
  // if no data available
  if (!hasData && !loading) {
    const noDataMessage = getNoDataMessage(filter, hasData);
    return (
      <Box
        sx={{
          height: "74vh",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Alert severity="info" sx={{ maxWidth: 600 }}>
          <Typography variant="h6" gutterBottom>
            No Data Found
          </Typography>
          <Typography variant="body2">{noDataMessage}</Typography>
        </Alert>
      </Box>
    );
  }

  return (
    <Box className="ag-theme-alpine" sx={{ height: "74vh", width: "100%" }}>
      <Box sx={{  minWidth: "1200px",height: "100%" }}>
        {loading ? (
          <Loader />
        ) : (
          <AgGridReact
           domLayout="normal"
            tooltipInteraction={true}
            pagination={true}
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={{
              filter: true,
              floatingFilter: true,
              resizable: true,
              // maxWidth:200,
              minWidth:20,
              // flex:1,
              tooltipValueGetter: (params) => {
      return params.value ?? ''; 
    },
            }}
// onGridReady={(params: GridReadyEvent) => {
//   params.columnApi?.autoSizeAllColumns();
// }}
debounceVerticalScrollbar={true}
            tooltipShowDelay={300}
            onCellDoubleClicked={(params) => copyPopup(params)}
          />
        )}
      </Box>
    </Box>
  );
};

export default Table;

 // const fetchData = async () => {
  //   setLoading(true);
  //   setError(null)

  //   if(!url) return;

  //   try {
  //     const response = await axios.get("api/pactdetails");
  //     const data = response.data;
  //     // const data = TPO_DATA.projects_details;
  //     if(Array.isArray(data) && data.length > 0){
  //       setData(data);
  //       toast.success("Data fetched successfully!");
  //     const uniqueTeams: string[] = Array.from(
  //       new Set(
  //         data
  //           ?.map((item: any) => item.primaryteamname)
  //           .filter((name: string | undefined | null) => !!name)
  //       )
  //     );
  //     setTeams(uniqueTeams);
  //   }else{
  //     setData([])
  //     setError("No data available")
  //     toast.warning("No data found")
  //   }
  //   } catch (error: any) {
  //     console.log("Error fetching data:", error);
  //     setError(error.message);
  //     setData([])
  //     toast.error("Failed to fetch data",error);
  //   }
  //   finally{
  //     setLoading(false)
  //   }
  // };

  //   const rowData = useMemo(() => {
  //     if (!Array.isArray(data)) return [];
  //     if (filter === "risks") {
  //       return data.map((risk) => ({
  //         pactid: risk.pactid,
  //         pacturl: risk?.pacturl || "#localhost:2000",
  //         risk_id: risk.risk_id,
  //         risk_description: risk.risk_description,
  //         impact: risk.impact,
  //         likelihood: risk.likelihood,
  //         mitigation: risk.mitigation,
  //       }));
  //     }
  //     if (filter === "issues") {

  //       return data.map((issue) => ({

  //         pactid: issue.pactid,
  //         pacturl: issue?.pacturl || "#localhost:2000",
  //         issue_id: issue.issue_id,
  //         issue_description: issue.issue_description,
  //         impact: issue.impact,
  //         status: issue.status,
  //         resolution_plan: issue.resolution_plan,
  //       }));
  //     }
  //     if (filter === "milestone") {
  //       return data.map((milestone) => ({
  //         pactid: milestone.pactid,
  //         pacturl: milestone.pacturl || "#localhost:2000",
  //         mosno: milestone.mosno,
  //         mosdescription: milestone.mosdescription,
  //         mosownership: milestone.mosownership,
  //         mosmilestone: milestone.mosmilestone,
  //         mosstatus: milestone.mosstatus,
  //       }));
  //     }
  //     if(filter === "latestupdate") {
  //       return data.map((update) => ({
  //         pactid: update.pactid,
  //         lastupdatedate: update.lastupdatedate,
  //         lastupdate: update.lastupdate,
  //         lastupdatestatus: update.lastupdatestatus,
  //       }));
  //     }
  //     return data.map((project) => ({
  //       pactid: project?.pactid,
  //       pacturl: project?.pacturl || "#localhost:2000",
  //       projectname: project?.projectname,
  //       department: project?.department,
  //       startdate: project?.startdate,
  //       duedate: project?.duedate || "N/A",
  //       pactstatus: project?.pactstatus,
  //       sponsors: project?.sponsors,
  //       projectlead: project?.projectlead,
  //       primaryteamname: project?.primaryteamname,
  //       delivery_status: project?.delivery_status,
  //       risks: project?.num_risks,
  //       issues: project?.num_issues,
  //       lastupdatestatus: project?.lastupdatestatus,
  //     }));
  //   }, [data, filter]);

  //   const getColumns = () => {
  //     switch (filter) {
  //       case "risks":
  //         return [
  //           {
  //             headerName: "Favourites",
  //             field: "favourites",
  //             cellRenderer: FavCellRender,
  //             flex:0.9
  //           },
  //           {
  //             headerName: "PACT ID",
  //             field: "pactid",
  //             cellRenderer: PactIdCell,
  //           },
  //           { headerName: "Id", field: "risk_id" },
  //           { headerName: "Risk", field: "risk_description",flex:4 },
  //           { headerName: "Impact", field: "impact" },
  //           { headerName: "Likelihood", field: "likelihood" },
  //           { headerName: "Mitigation Plan", field: "mitigation",flex:3 },
  //         ];

  //       case "issues":
  //         return [
  //           {
  //             headerName: "Favourites",
  //             field: "favourites",
  //             cellRenderer: FavCellRender,
  //             flex:0.3
  //           },
  //           {
  //             headerName: "PACT ID",
  //             field: "pactid",
  //             cellRenderer: PactIdCell,
  //             flex:0.4
  //           },

  // {headerName: "Id", field: "issue_id", flex:0.4 },
  //           { headerName: "Issue", field: "issue_description" },
  //           { headerName: "Impact", field: "impact", flex:0.5 },
  //           { headerName: "Status", field: "status", cellRenderer: StatusCell,flex:0.5 },
  //           { headerName: "Resolution Plan", field: "resolution_plan" },
  //         ];

  //       case "milestone":
  //         return [
  //           {
  //             headerName: "Favourites",
  //             field: "favourites",
  //             cellRenderer: FavCellRender,
  //             flex:0.4
  //           },
  //           {
  //             headerName: "PACT ID",
  //             field: "pactid",
  //             cellRenderer: PactIdCell,
  //             flex:0.5

  //           },

  //           { headerName: "MOS No.", field: "mosno" ,flex:0.5},
  //           { headerName: "Description", field: "mosdescription", flex:2},
  //           { headerName: "Ownership", field: "mosownership",flex:0.9},
  //           { headerName: "Milestone", field: "mosmilestone" },
  //           { headerName: "Status", field: "mosstatus", cellRenderer: UpdateCell,flex:0.5 },
  //         ];
  //       case "latestupdate":
  //         return [
  //             {
  //             headerName: "Favourites",
  //             field: "favourites",
  //             cellRenderer: FavCellRender,
  // flex:0.5
  //           },
  //           { headerName: "PACT ID", field: "pactid", cellRenderer: PactIdCell, flex:0.7},
  //           { headerName: "Latest Update Date", field: "lastupdatedate" },
  //           { headerName: "Latest Update ", field: "lastupdate",flex:3 },
  //           { headerName: "Status ", field: "lastupdatestatus",cellRenderer:UpdateCell },
  //         ];
  //       default:
  //         return [
  //           {
  //             headerName: "Favourites",
  //             field: "favourites",
  //             cellRenderer: FavCellRender,
  //           },
  //           {
  //             headerName: "PACT ID",
  //             field: "pactid",
  //             cellRenderer: PactIdCell,
  //           },
  //           {
  //             headerName: "Project Name",
  //             field: "projectname",
  //             // tooltipValueGetter: (p: ITooltipParams) => p.value,
  //              cellRenderer: (params: any) => <EllipsisCellRenderer value={params.value} />,
  //           },
  //           { headerName: "Department", field: "department" },
  //           { headerName: "Start Date", field: "startdate" },
  //           { headerName: "Due Date", field: "duedate" },
  //           {
  //             headerName: "Pact Status",
  //             field: "pactstatus",
  //             cellRenderer: PactStatusCell,
  //           },
  //           { headerName: "Sponsors", field: "sponsors" },
  //           { headerName: "Project Lead", field: "projectlead" },
  //           { headerName: "Team", field: "primaryteamname", cellRenderer: TeamNameCell },
  //           {
  //             headerName: "Delivery Status",
  //             field: "deliverystatus",
  //             cellRenderer: DeliveryCell,
  //           },

  //           {
  //             headerName: "Risks",
  //             field: "num_risks",
  //             autoHeight: true,
  //             cellRenderer: RisksCellRenderer,
  //           },
  //           {
  //             headerName: "Issues",
  //             field: "issues",
  //             autoHeight: true,
  //             cellRenderer: IssueCells,
  //           },
  //           {
  //             headerName: "Latest Update Status",
  //             field: "lastupdatestatus",
  //             cellRenderer: LatestUpdateCell,
  //           },
  //         ];
  //     }
  //   };
