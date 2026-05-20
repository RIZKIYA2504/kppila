import { useState, useEffect } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import dayjs from 'dayjs';

import ChartUser from './ChartUser';
import StatCard from './StatCard';
import MapComponent from './MapComponent';
import CustomDatePicker from './CustomDatePicker';
import SalesCard from './SalesCard';
import SalesChart from './SalesChart';
import DonutChart from './DonutChart';

export default function MainGrid({ totalUsers }) {
  const [tanggal, setTanggal] = useState(dayjs());
  const tanggalMulai = tanggal.subtract(30, 'day').format('DD MMM YYYY');
  const tanggalAkhir = tanggal.format('DD MMM YYYY');

  // --- LOGIKA JAM & TANGGAL LIVE REAL-TIME UNTUK FOOTER ---
  const [waktuOtomatis, setWaktuOtomatis] = useState(dayjs().format('DD-MM-YYYY | HH:mm:ss'));

  useEffect(() => {
    const interval = setInterval(() => {
      setWaktuOtomatis(dayjs().format('DD-MM-YYYY | HH:mm:ss'));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const keuanganCards = [
    {
      title: 'Pendapatan Bulan Ini',
      interval: '30 hari terakhir',
      value: 'Rp 0,00',
      trend: 'up',
      data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
    {
      title: 'Laba/Rugi Bulan Ini',
      value: 'Rp 0,00',
      interval: '30 hari terakhir',
      trend: 'neutral',
      data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
    {
      title: 'Pending Approval',
      value: '0',
      interval: '30 hari terakhir',
      trend: 'neutral',
      data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
    {
      title: 'Akun Aktif',
      value: totalUsers?.toString() || '0',
      interval: '30 hari terakhir',
      trend: 'up',
      data: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    },
  ];

  return (
    <Box sx={{ width: '100%', maxWidth: { sm: '100%', md: '1700px' } }}>
      
      {/* Pilih Tanggal */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
        <CustomDatePicker onDateChange={setTanggal} />
        <Typography variant="caption" color="text.secondary">
          {tanggalMulai} — {tanggalAkhir}
        </Typography>
      </Box>

      {/* Sales Cards */}
      <Grid container spacing={2} columns={12} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Grid container spacing={2} columns={12} sx={{ mb: 2 }}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <SalesCard title="Sales Products" value="2341+" percentage={80} color="#6C8EF5" icon="📦" />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <SalesCard title="Stok Products" value="178+" percentage={30} color="#4CAF50" icon="🗃️" />
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <SalesCard title="Return Products" value="67+" percentage={20} color="#FF6B6B" icon="↩️" />
            </Grid>
          </Grid>
          <SalesChart />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <DonutChart />
        </Grid>
      </Grid>

      {/* Keuangan Cards */}
      <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
        Keuangan Bulan Ini
      </Typography>
      <Grid container spacing={2} columns={12} sx={{ mb: 2 }}>
        {keuanganCards.map((card, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, lg: 4 }}>
            <StatCard {...card} />
          </Grid>
        ))}
      </Grid>

      {/* Maps & Chart User */}
      <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
        Lokasi & Data User
      </Typography>
      <Grid container spacing={2} columns={12} sx={{ mb: 2 }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <MapComponent />
        </Grid>
        <Grid size={{ xs: 12, md: 4 }}>
          <ChartUser />
        </Grid>
      </Grid>

     {/* FOOTER LIVE REAL-TIME CLOCK - SEKARANG DI TENGAH HALAMAN */}
      <Box
        component="footer"
        sx={{
          py: 2,
          borderTop: '1px solid',
          borderColor: 'divider',
          display: 'flex',
          flexDirection: 'column', 
          justifyContent: 'center', 
          alignItems: 'center',     
          gap: 1,                   
          mt: 4,
          width: '100%'
        }}
      >
        <Typography variant="body2" color="text.secondary" align="center">
          © {waktuOtomatis} | <strong>rizkiya brilianti nafilah </strong>
        </Typography>

        <Link
          href="https://www.linkedin.com/in/rizkiya-brilianti/"
          target="_blank"
          rel="noopener"
          underline="hover"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 0.5,
            color: '#0A66C2',
            fontWeight: 'medium',
            fontSize: '0.875rem',
          }}
        >
          <LinkedInIcon fontSize="small" />
          LinkedIn
        </Link>
      </Box>

    </Box>
  );
}