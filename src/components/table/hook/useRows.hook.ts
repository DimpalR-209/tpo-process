import { useMemo } from "react";
// import { PactData } from "../types/pact"; 

export const useRows = (data: any[], filter: string) => {
  return useMemo(() => {
    if (!Array.isArray(data)) return [];

    // const fallbackUrl = "#localhost:2000";

    switch (filter) {
      case "risks":
        return data.map((risk) => ({
          pactid: risk.pactid,
          pacturl: risk?.pacturl ,
          risk_id: risk.risk_id,
          risk_description: risk.risk_description,
          impact: risk.impact,
          likelihood: risk.likelihood,
          mitigation: risk.mitigation,
        }));

      case "issues":
        return data.map((issue) => ({
          pactid: issue.pactid,
          pacturl: issue?.pacturl,
          issue_id: issue.issue_id,
          issue_description: issue.issue_description,
          impact: issue.impact,
          status: issue.status,
          resolution_plan: issue.resolution_plan,
        }));

      case "milestone":
        return data.map((milestone) => ({
          pactid: milestone.pactid,
          pacturl: milestone?.pacturl ,
          mosno: milestone.mosno,
          mosdescription: milestone.mosdescription,
          mosownership: milestone.mosownership,
          mosmilestone: milestone.mosmilestone,
          mosstatus: milestone.mosstatus,
        }));

      case "latestupdate":
        return data.map((update) => ({
          pactid: update.pactid,
          lastupdatedate: update.lastupdatedate,
          lastupdate: update.lastupdate,
          lastupdatestatus: update.lastupdatestatus,
        }));

      default:
        return data.map((project) => ({
          pactid: project?.projectid,
          isfavourite: project?.isfavourite || false,
          pacturl: project?.pacturl,
          projectname: project?.projectname,
          department: project?.department,
          startdate: project?.startdate,
          duedate: project?.duedate || "N/A",
          pactstatus: project?.pactstatus,
          sponsors: project?.sponsors,
          projectlead: project?.projectlead,
          primaryteamname: project?.primaryteamname,
          delivery_status: project?.delivery_status,
          no_of_delays: project?.no_of_delays,
          risks: project?.num_risks,
          issues: project?.num_issues,
          lastupdatestatus: project?.lastupdatestatus,
        }));
    }
  }, [data, filter]);
};
