import {
  Box,
  Button,
  Chip,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import CachedIcon from "@mui/icons-material/Cached";
import { useFilterBar, FILTER_OPTIONS } from "./hook/useFilterBar.hook"

const FilterBar = () => {
  const {
    currentFilter,
    handleFilterByUI,
    handleReset,
    noOfDeliveredProjects,
    noOfLiveProjects,
  } = useFilterBar();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        justifyContent: "space-between",
        bgcolor: "#fff",
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
          py: 1,
          px: 2,
        }}
      >
        <Typography
          sx={{ fontSize: "0.rem", bgcolor: "#f5f5f5", p: 1, borderRadius: 3 }}
        >
          Filter By:
        </Typography>
        <Box sx={{ display: "flex", gap: 2, fontSize:"1rem"}}>
          {FILTER_OPTIONS.map(({ name, option }) => (
            <Button
              key={option}
              onClick={() => handleFilterByUI(option)}
              variant={currentFilter === option ? "contained" : "outlined"}
              sx={{ cursor: "pointer", variant: "outlined", overflow: "hidden" }}
              size="small"
            >
              {name}
            </Button>
          ))}
        </Box>
      </Box>
      <Box sx={{ display: "flex" }}>
        <Box sx={{ display: "flex", gap: 2, p: 2 }}>
          <Chip label={`Delivered: ${noOfDeliveredProjects}`} />
          <Chip label={`Live: ${noOfLiveProjects}`} />
        </Box>
        <Tooltip title="Reset Data">
          <IconButton onClick={() => currentFilter !== "" && handleFilterByUI(currentFilter, true)}>
            <CachedIcon sx={{ color: "#1976d2" }} />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
};

export default FilterBar;

 