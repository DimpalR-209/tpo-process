import { Box, Chip, Typography } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useState, useEffect } from "react";
import dayjs, { Dayjs } from "dayjs";

interface DatePickerComponentProps {
  onDateRangeChange?: (range: {
    fromDate: Date | null;
    toDate: Date | null;
    label?: string;
  }) => void;
  initialRange?: { fromDate: Date | null | string; toDate: Date | null | string };
  initialLabel?: string;
}

const DatePickerComponent = ({
  onDateRangeChange,
  initialRange,
  initialLabel,
}: DatePickerComponentProps) => {

  const [fromDate, setFromDate] = useState<Dayjs | null>(
    initialRange ? dayjs(initialRange.fromDate) : dayjs().startOf("day")
  );
  const [toDate, setToDate] = useState<Dayjs | null>(
    initialRange ? dayjs(initialRange.toDate) : dayjs().endOf("day")
  );
  const [selectedLabel, setSelectedLabel] = useState<string | null>(
    initialLabel || null
  );

  const handlePresetSelect = (label: string, days: number) => {
    const end = dayjs().endOf("day");
    let start: Dayjs;
    
    if (label === "Till Today") {
      start = dayjs().startOf("year");
    }
  else {
    start = dayjs().subtract(days!, "day").startOf("day");
  }
    setFromDate(start);
    setToDate(end);
    setSelectedLabel(label);

    onDateRangeChange?.({
      fromDate: start.toDate(),
      toDate: end.toDate(),
      label,
    });
  };

  useEffect(() => {
    if (initialRange) {
      setFromDate(initialRange.fromDate ? dayjs(initialRange.fromDate) : null);
      setToDate(initialRange.toDate ? dayjs(initialRange.toDate) : null);
      setSelectedLabel(initialLabel ?? null);
    }
  }, [initialRange]);

  return (
    <Box sx={{}}>
     
      <>
        <Box sx={{ left: 10, display: "flex", gap: 1, mb: 2 }}>
          {[
            { label: "Last 1 Month", days: 30 },
            { label: "Last 3 Months", days: 90 },
            { label: "Last 6 Months", days: 180 },
            { label: "Till Today", days: 1 },
          ].map(({ label, days }) => (
            <Chip
              key={label}
              label={label}
              size="small"
              sx={{ cursor: "pointer" }}
              onClick={() => handlePresetSelect(label, days)}
              color={selectedLabel === label ? "primary" : "default"}
            />
          ))}
        </Box>
      </>
     
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Box
          sx={{
            display: "flex",
            gap: 2,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          <DatePicker
           slotProps={{
              textField: {
                size: "small",
              },
            }}
            label="From"
            value={fromDate}
            onChange={(date) => {
              setFromDate(date);
              setSelectedLabel(null);
              onDateRangeChange?.({
                fromDate: date?.toDate() ?? null,
                toDate: toDate?.toDate() ?? null,
                label: "Custom",
              });
            }}
            
          />
          <DatePicker
           slotProps={{
              textField: {
                size: "small",
              },
            }}
            label="To"
            value={toDate}
             onChange={(date) => {
              setToDate(date);
              setSelectedLabel(null);
              onDateRangeChange?.({
                fromDate: fromDate?.toDate() ?? null,
                toDate: date?.toDate() ?? null,
                label: "Custom",
              });
            }}
          />
        </Box>
      </LocalizationProvider>
    </Box>
  );
};

export default DatePickerComponent;
