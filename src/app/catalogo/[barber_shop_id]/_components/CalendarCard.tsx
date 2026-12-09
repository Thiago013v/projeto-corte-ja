import { DateCalendar } from "@mui/x-date-pickers/DateCalendar";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { Dayjs } from "dayjs";

export default function CalendarCard() {
  const [newDate, setNewDate] = useState<Dayjs | null>(null);

  useEffect(() => {
    async function getCurrentDate() {
      const date = new Date();

      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const day = date.getDate();

      setNewDate(dayjs(`${year}-${month}-${day}`));
    }

    getCurrentDate();
  }, []);

  return (
    <div className="flex flex-col juystify-center items-center w-full">
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateCalendar
          value={newDate}
          onChange={(newValue) => {
            setNewDate(newValue);
            console.log(newDate?.day());
          }}
        ></DateCalendar>
      </LocalizationProvider>
    </div>
  );
}
