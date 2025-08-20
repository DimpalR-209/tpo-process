
import type { ICellRendererParams } from "ag-grid-community";
import { Tooltip } from "@mui/material";
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import { useEffect, useRef, useState } from "react";
import axios from "../../config/axiosInstance";
import { Star } from "@mui/icons-material";
import { useDataContext } from "../../context/DataContext";
import { toast } from "react-toastify";
import axiosInstance from "../../config/axiosInstance";

export const FavCellRender = (props: ICellRendererParams) => {
  const { data,api } = props;
  const { setData,filter } = useDataContext();

  const toggleFavourite = async (pactid: string, isfavourite: boolean) => {
    try {
      const identifier = filter || "pactdetails";
      const response = await axios.post("/api/favourites", {
        pactid,
        identifier,
        isfavourite
      })

      if(response.data?.data){
        toast.success(`PACT ${isfavourite ? "added to" : "removed from"} favourites!`);
        const updated=response.data.data
        setData((prevData:any[])=>
        prevData.map((row:any)=>
        row.pactid ===updated.pactid 
      && (row.identifier ===filter || !row.identifier)     // might be error 
        ? {...row,isfavourite:updated.isfavourite}
        :row
        ))
        
        api.refreshCells({force: true});
        api.refreshClientSideRowModel("sort")
      }
      //  const data=response.data.pactid

      console.log(data)
    } catch (error) { 
      toast.error("Error toggling favourite");
      console.error("Error toggling favourite:", error);
    }
  };

  return (
    <Tooltip
      title={data.isfavourite ? "Remove from Favorites" : "Add to Favorites"}
    >
      <span
        onClick={() => toggleFavourite(data.pactid, !data.isfavourite)}
        style={{ cursor: "pointer" }}
      >
        {data.isfavourite ? (
          <Star sx={{ color: "gold" }} />
        ) : (
          <StarBorderOutlinedIcon />
        )}
        
      </span>
    </Tooltip>
  );
};

// export const FavCellRender = (params: ICellRendererParams) => {
//  const { updateRows } = useDataContext();

//   const pactid = params?.data?.pactid;
//   const isFav = params?.data?.isFavorite || false;
//   const toggleFav = async () => {
//     try {
//       axiosInstance.post(`api/favorite`, { pactid, isFavorite: !isFav });
//       updateRows(pactid, { isFavorite: !isFav });
//     } catch (error) {
//       console.error("Failed to update favorite", error);
//     }
//   };

//   return (
//      <Tooltip title={isFav ? "Unmark Favorite" : "Mark as Favorite"} arrow>
//       <i
//         onClick={toggleFav}
//         style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
//       >
//         {isFav ? (
//           <Star style={{ color: "#fbc02d" }} />
//         ) : (
//           <StarBorderOutlinedIcon />
//         )}
//       </i>
//     </Tooltip>
//   );
// };

export const DeliveryCell = (props: ICellRendererParams) => {
  const { data } = props;
  const status = data?.delivery_status?.toLowerCase();
  const isDelayed = status === "delay" || status === "delayed";

  const daysLate= data?.no_of_delays

  return (
    <div
      style={{ color: (isDelayed || data?.delivery_status === "missing") ? "red" : "green", cursor: "pointer",fontWeight: "bold", textTransform: "uppercase"}}
      title={
        isDelayed
          ? daysLate !== null
            ? `Late by ${daysLate} days`
            : "Late (days not available)"
          : "0 days"
      }
    >
      {status}
    </div>
  );
};

// export const DeliveryCell = (props: ICellRendererParams) => {
//   const { data } = props;
//   const status = data?.delivery_status || '';
//   const isDelayed = status.toLowerCase() === "delayed" || status.toLowerCase() === "delay";
//   const daysLate = data?.no_of_delays || 0;
//   console.log(data)
//   const [isHovered, setIsHovered] = useState(false);

//   return (
//     <div
//       style={{ color: isDelayed ? "red" : "green", cursor: "pointer",fontWeight:"bold", textTransform: "capitalize"}}
//       onMouseEnter={() => setIsHovered(true)}
//       onMouseLeave={() => setIsHovered(false)}
//     >
//       {status.toUpperCase()} {isHovered && isDelayed && `(Late by ${daysLate} days)`}
//     </div>
//   );
// };

// export const DeliveryCell = (props: ICellRendererParams) => {
//   const { data } = props;
//   const status = data?.delivery_status?.toLowerCase();
//   const isDelayed = status === "delay" || status === "delayed";

//   const [daysLate, setDaysLate] = useState<number | null>(null);
//   const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const fetchDaysLate = () => {
//     if ( data?.pactid && isDelayed) { //add isDelayed
//       axiosInstance
//         .get(`/api/days-late/${data.pactid}`)
//         .then((res) => {
//           setDaysLate(res.data.daysLate); 
//         })
//         .catch((err) => console.error(err));
//     }
//   };

//   const handleMouseEnter = () => {
//     debounceTimer.current = setTimeout(() => {
//       fetchDaysLate();
//     }, 1000);
//   };

//   const handleMouseLeave = () => {
//     if (debounceTimer.current) {
//       clearTimeout(debounceTimer.current); 
//     }
//   };

//   return (
//     <div
//       style={{ color: isDelayed ? "red" : "black", cursor: "pointer" }}
//       onMouseEnter={handleMouseEnter}
//       onMouseLeave={handleMouseLeave}
//     >
//       {status} {daysLate !== null && `(Late by ${daysLate} days)`}
//     </div>
//   );
// };

// export const PactIdCell = (props: ICellRendererParams) => {

//   const { data } = props;
//   // console.log(data);
//   const url = data?.pacturl ;
//   if(!url) {
//     toast.info("No URL available");
//   }
//   const displayText = data?.pactid;

//   return (
//     <Tooltip title={url} arrow>
//       <a
//         href={url}
//         target="_blank"
//         rel="noopener noreferrer"
//         style={{
//           cursor: "pointer",
//           color: "#1976d2",
//           textDecoration: "underline",
//         }}
//       >
//         {displayText}
//       </a>
//     </Tooltip>
//   );
// };

export const PactIdCell = (props: ICellRendererParams) => {
  const { data } = props;
  const url = data?.pacturl;
  const displayText = data?.pactid;

  const handleClick = (e: React.MouseEvent) => {
    if (!url) {
      e.preventDefault();
      toast.info("No URL available");
    }
  };

  return (
    <Tooltip title={url || "No URL available"} arrow>
      <a
        href={url || "#"}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          cursor: "pointer",
          color: "#1976d2",
          textDecoration: "underline",
        }}
        onClick={handleClick}
      >
        {displayText}
      </a>
    </Tooltip>
  );
};
export const PactStatusCell = (props: ICellRendererParams) => {
  const rawStatus = props?.data?.pactstatus || "UNKNOWN";
  const status = rawStatus?.toLowerCase();

  const colorMap: Record<string, string> = {
    "in progress": "green",
    complete: "#1976d2",
    completed: "#1976d2",
    draft: "gray",
    "pending close": "#ce7f24ff",
    pending: "#ce7f24ff",
    kickoff: "#b463ebff",
    "kick off": "#b463ebff",
    "missing": '#ee1717ff',
    "unknown": '#ee1717ff',
    "delayed": '#ee1717ff',
    "done": '#1976d2'
  };

  const color = colorMap[status] || "#ee1717ff";

  return (
    <span style={{ color, fontWeight: "bold" }}>{rawStatus.toUpperCase()}</span>
  );
};

export const UpdateCell = (props: ICellRendererParams) => {
  const rawStatus = props?.data?.updatestatus || props?.data?.lastupdatestatus || props.data?.mosstatus
    || "UNKNOWN";
  const status = rawStatus.toLowerCase();

  const colorMap: Record<string, string> = {
    "not updated": "#ee1717ff",
    updated: "#1976d2",
    pending: "gray",
    "in progress": "green",
    "not started": "gray",
    closed: "green",
    "completed": "#1976d2",
    delayed:"red"
  };

  const color = colorMap[status] || "black";

  return (
    <span style={{ color, fontWeight: "bold" }}>{rawStatus.toUpperCase()}</span>
  );
};

export const TeamNameCell = (props: ICellRendererParams) => {
  const toCamelCase = (text: string) => {
    return text
      .toLowerCase()
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };
  const teamName = props?.data?.primaryteamname || "MISSING";
  //   console.log(teamName);
  return <span>{toCamelCase(teamName)}</span>;
};

export const StatusCell = (props: ICellRendererParams) => {
  // console.log(props)
  const rawStatus = props?.data?.status || "Unknown";
  const status = rawStatus.toLowerCase();

  const color = status === "closed" ? "green" : "red";

  return (
    <span style={{ color, fontWeight: "bold", textTransform: "capitalize" }}>
      {rawStatus.toUpperCase()}
    </span>
  );
}; 