import { Autocomplete, Box, Button, Checkbox, TextField } from "@mui/material";
import FilterBar from "./FilterBar";
import DatePickerComponent from "../datepicker/DatePicker";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { DATE_OPTIONS, useTopBarFilter } from "./hook/useTopBar.hook";
import { useEffect, useState } from "react";

const icon = <CheckBoxOutlineBlankIcon fontSize="small" />;
const checkedIcon = <CheckBoxIcon fontSize="small" />;

const TopBar = () => {
  const {
    typeOfDate,
    setTypeOfDate,
    dateRange,
    setDateRange,
    dateRangeLabel,
    setDateRangeLabel,
    selectedTeam,
    setSelectedTeam,
    filterByTeamNameDate,
    clearFilter,
    filter,
    teams,
  } = useTopBarFilter();

const [hiddenTopBar, setHiddenTopBar] = useState(false);

useEffect(() => {
  if (
    filter === "risks" ||
    filter === "issues" ||
    filter === "milestone" ||
    filter === "latestupdate"
  ) {
    setHiddenTopBar(true);
  } else {
    setHiddenTopBar(false);
  }
}, [filter]);

  return (
    <Box
      sx={{
       
        display: "flex",
        flexDirection: "column",
        py: 1,
        borderRadius: "10px",
        bgcolor: "#f5f5f5",
        width: "100%",
        // alignItems: "center"
        
      }}
    >
 {/* Inline FilterBar Component */}
      <Box>
        <FilterBar />
      </Box>
   
        <Box
          sx={{
             display: hiddenTopBar ? "none" : "flex" ,
            width: "100%",
 
            alignItems: "end",
            gap: 2,
            p: 2,
          }}
        >
          {/* Date Type Dropdown */}
          <Autocomplete
            size="small"
            value={typeOfDate}
            onChange={(event, newValue) => setTypeOfDate(newValue || "")}
            options={DATE_OPTIONS}
            sx={{ width: 200 }}
            renderInput={(params) => (
              <TextField {...params} label="Date Type" />
            )}
          />

          {/* Date Picker */}
          <DatePickerComponent
            onDateRangeChange={({ fromDate, toDate, label }) => {
              setDateRange({ fromDate, toDate });
              setDateRangeLabel(label || "Custom");
            }}
            initialRange={dateRange}
            initialLabel={dateRangeLabel}
          />

          {/* Team Filter */}
          <Autocomplete
            size="small"
            multiple
            id="teams-filter"
            options={teams}
            value={selectedTeam}
            onChange={(event, newValue) => setSelectedTeam(newValue)}
            disableCloseOnSelect
            getOptionLabel={(option) => option || ""}
            renderOption={(props, option, { selected }) => (
              <li {...props} key={option}>
                <Checkbox
                  icon={icon}
                  checkedIcon={checkedIcon}
                  style={{ marginRight: 8 }}
                  checked={selected}
                />
                {option}
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label="Team"
                placeholder="Select team(s)"
              />
            )}
            style={{ width: 400 }}
          />

          {/* Action Buttons */}

          <Button
            // disabled={
            //   filter === "risks" ||
            //   filter === "issues" ||
            //   filter === "milestone" ||
            //   filter === "latestupdate"
            // }
            variant="contained"
            onClick={filterByTeamNameDate}
          >
            Filter
          </Button>
          <Button variant="outlined" onClick={clearFilter}>
            Reset Filter
          </Button>
        </Box>
    

     
    </Box>
  );
};

export default TopBar;