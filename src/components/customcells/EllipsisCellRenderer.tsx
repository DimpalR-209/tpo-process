import React, { useRef, useState, useEffect } from "react";
import { Tooltip } from "@mui/material";

interface Props {
  value: string;
}

const EllipsisCellRenderer: React.FC<Props> = ({ value }) => {
  const spanRef = useRef<HTMLSpanElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const span = spanRef.current;
    if (span) {
      setIsOverflowing(span.scrollWidth > span.clientWidth);
    }
  }, [value]);

  return (
 <Tooltip
  title={isOverflowing ? value : ""}
  arrow
  disableInteractive
  componentsProps={{
    tooltip: {
      sx: {
        fontSize: "1rem", 
        bgcolor: "#333", 
        color: "#fff",   
      },
    },
  }}
>
      <span
        ref={spanRef}
        style={{
          display: "inline-block",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          maxWidth: "100%",
          fontSize:"15px"
        }}
      >
        {value}
      </span>
    </Tooltip>
  );
};
    
export default EllipsisCellRenderer;
