import * as React from 'react';
import dayjs from 'dayjs';
import 'dayjs/locale/id';
import { useForkRef } from '@mui/material/utils';
import Button from '@mui/material/Button';
import CalendarTodayRoundedIcon from '@mui/icons-material/CalendarTodayRounded';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import {
  usePickerContext,
  useSplitFieldProps,
} from '@mui/x-date-pickers';

dayjs.locale('id');

// Daftar nama hari dalam Bahasa Indonesia
const hariIndonesia = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function ButtonField(props) {
  const { forwardedProps } = useSplitFieldProps(props, 'date');
  const pickerContext = usePickerContext();
  const handleRef = useForkRef(pickerContext.triggerRef, pickerContext.rootRef);

  // 1. Ambil nilai tanggal yang sedang terpilih
  const selectedValue = pickerContext.value;

  // 2. Format teks tombol: Jika ada tanggal, tampilkan "NamaHari, DD MMMM YYYY"
  let buttonText = 'Pilih Tanggal'; // Teks default jika kosong
  if (selectedValue != null) {
    const namaHari = hariIndonesia[selectedValue.day()]; // Ambil nama hari sesuai tanggal terpilih
    const sisaTanggal = selectedValue.format('DD MMM YYYY');
    buttonText = `${namaHari}, ${sisaTanggal}`; // Menggabungkan Hari + Tanggal
  }

  return (
    <Button
      {...forwardedProps}
      variant="outlined"
      ref={handleRef}
      size="small"
      startIcon={<CalendarTodayRoundedIcon fontSize="small" />}
      sx={{ minWidth: 'fit-content', textTransform: 'none' }} // textTransform none agar tulisan tidak kapital semua
      onClick={() => pickerContext.setOpen((prev) => !prev)}
    >
      {/* 3. Tampilkan teks tombol yang sudah kita racik di atas */}
      {buttonText}
    </Button>
  );
}

export default function CustomDatePicker({ onDateChange }) {
  // Nilai default adalah tanggal hari ini
  const [value, setValue] = React.useState(dayjs());

  const handleChange = (newValue) => {
    setValue(newValue);
    if (onDateChange) onDateChange(newValue);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="id">
      <DatePicker
        value={value}
        onChange={handleChange}
        slots={{ field: ButtonField }}
        slotProps={{
          nextIconButton: { size: 'small' },
          previousIconButton: { size: 'small' },
        }}
        views={['day', 'month', 'year']}
      />
    </LocalizationProvider>
  );
}