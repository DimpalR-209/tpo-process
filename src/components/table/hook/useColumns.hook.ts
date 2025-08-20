import { useMemo } from "react";
import type { ColDef } from "ag-grid-community";
import {
  DeliveryCell,
  FavCellRender,
  PactIdCell,
  PactStatusCell,
  StatusCell,
  TeamNameCell,
  UpdateCell,
} from "../TableCells";
import RisksCellRenderer from "../../customcells/RiskCells";
import IssueCells from "../../customcells/IssueCells";
import LatestUpdateCell from "../../customcells/LatestUpdateCells";

export const useColumns = (filter: string): ColDef[] => {
  return useMemo(() => {
    switch (filter) {
      case "risks":
        return [
          { headerName: "Favourites", field: "isfavourite", cellRenderer: FavCellRender, flex: 0.9,  sortable: true, sort: "desc", comparator: (a, b) => Number(b) - Number(a) },
          { headerName: "PACT ID", field: "pactid", cellRenderer: PactIdCell },
          { headerName: "Id", field: "risk_id" },
          { headerName: "Risk", field: "risk_description", flex: 4 },
          { headerName: "Impact", field: "impact" },
          { headerName: "Likelihood", field: "likelihood" },
          { headerName: "Mitigation Plan", field: "mitigation", flex: 3 },
        ];

      case "issues":
        return [
          { headerName: "Favourites", field: "isfavourite", cellRenderer: FavCellRender, flex: 0.3 },
          { headerName: "PACT ID", field: "pactid", cellRenderer: PactIdCell, flex: 0.4 },
          { headerName: "Id", field: "issue_id", flex: 0.4 },
          { headerName: "Issue", field: "issue_description" },
          { headerName: "Impact", field: "impact", flex: 0.5 },
          { headerName: "Status", field: "status", cellRenderer: StatusCell, flex: 0.5 },
          { headerName: "Resolution Plan", field: "resolution_plan" },
        ];

      case "milestone":
        return [
          { headerName: "Favourites", field: "isfavourite", cellRenderer: FavCellRender, flex: 0.4 },
          { headerName: "PACT ID", field: "pactid", cellRenderer: PactIdCell, flex: 0.5 },
          { headerName: "MOS No.", field: "mosno", flex: 0.5 },
          { headerName: "Description", field: "mosdescription", flex: 2 },
          { headerName: "Ownership", field: "mosownership", flex: 0.9 },
          { headerName: "Milestone", field: "mosmilestone" },
          { headerName: "Status", field: "mosstatus", cellRenderer: UpdateCell, flex: 0.5 },
        ];

      case "latestupdate":
        return [
          { headerName: "Favourites", field: "isfavourite", cellRenderer: FavCellRender, flex: 0.5 },
          { headerName: "PACT ID", field: "pactid", cellRenderer: PactIdCell, flex: 0.7 },
          { headerName: "Latest Update Date", field: "lastupdatedate" },
          { headerName: "Latest Update", field: "lastupdate", flex: 3 },
          { headerName: "Status", field: "lastupdatestatus", cellRenderer: UpdateCell },
        ];
default: return [
  // { headerName: "Favourites", field: "isFavorite", cellRenderer: FavCellRender, minWidth: 60,Width: 70},
  //  {
  //                       headerName: "Favourites", 
  //                       field: "isfavourite", 
  //                       cellRenderer: FavCellRender, 
  //                       maxWidth: 100, 
  //                       sortable: true,
  //                       sort: "desc",
  //                       comparator: (a, b) => Number(b) - Number(a),
  //                   },
          { headerName: "Favourites", field: "isfavourite", cellRenderer: FavCellRender,  sortable: true, sort: "desc", comparator: (a, b) => Number(a) - Number(b) },

  { headerName: "PACT ID", field: "pactid", cellRenderer: PactIdCell, minWidth: 60,  tooltipValueGetter: () => null },
  { headerName: "Project Name", field: "projectname", minWidth: 300 },
  { headerName: "Department", field: "department", minWidth: 100 },
  { headerName: "Start Date", field: "startdate", minWidth: 100 },
  { headerName: "Due Date", field: "duedate", minWidth: 100 },
  { headerName: "Pact Status", field: "pactstatus", cellRenderer: PactStatusCell, minWidth: 100 },
  { headerName: "Sponsors", field: "sponsors", minWidth: 100 },
  { headerName: "Project Lead", field: "projectlead", minWidth: 180 },
  { headerName: "Team", field: "primaryteamname", cellRenderer: TeamNameCell, minWidth: 60,Width: 70, },
  { headerName: "Delivery Status", field: "deliverystatus", cellRenderer: DeliveryCell,minWidth: 60,Width: 70,},
  { headerName: "Risks", field: "num_risks", autoHeight: true, cellRenderer: RisksCellRenderer, minWidth: 10 },
  { headerName: "Issues", field: "issues", autoHeight: true, cellRenderer: IssueCells,minWidth: 60,Width: 70, },
  { headerName: "Latest Update Status", field: "lastupdatestatus", cellRenderer: LatestUpdateCell,minWidth: 60,Width: 70,},
];

    //   default:
    //     return [
    //       { headerName: "Favourites", field: "favourites", cellRenderer: FavCellRender },
    //       { headerName: "PACT ID", field: "pactid", cellRenderer: PactIdCell },
    //       {
    //         headerName: "Project Name",
    //         field: "projectname",
    //         minWidth: 300,
    //         // cellRenderer: (params: any) => <EllipsisCellRenderer value={params.value} />,
            
    //       },
    //       { headerName: "Department", field: "department",minwidth: 300, },
    //       { headerName: "Start Date", field: "startdate" },
    //       { headerName: "Due Date", field: "duedate" },
    //       { headerName: "Pact Status", field: "pactstatus", cellRenderer: PactStatusCell },
    //       { headerName: "Sponsors", field: "sponsors" },
    //       { headerName: "Project Lead", field: "projectlead" },
    //       { headerName: "Team", field: "primaryteamname", cellRenderer: TeamNameCell },
    //       { headerName: "Delivery Status", field: "deliverystatus", cellRenderer: DeliveryCell },
    //       { headerName: "Risks", field: "num_risks", autoHeight: true, cellRenderer: RisksCellRenderer },
    //       { headerName: "Issues", field: "issues", autoHeight: true, cellRenderer: IssueCells },
    //       { headerName: "Latest Update Status", field: "lastupdatestatus", cellRenderer: LatestUpdateCell },
    //     ];
    }
  }, [filter]);
};
