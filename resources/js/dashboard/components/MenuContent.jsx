import { router } from '@inertiajs/react'
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';

import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded';
import AccountTreeRoundedIcon from '@mui/icons-material/AccountTreeRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import ListAltRoundedIcon from '@mui/icons-material/ListAltRounded';
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded';
import BookRoundedIcon from '@mui/icons-material/BookRounded';
import SouthRoundedIcon from '@mui/icons-material/SouthRounded';
import NorthRoundedIcon from '@mui/icons-material/NorthRounded';
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded';
import ReceiptLongRoundedIcon from '@mui/icons-material/ReceiptLongRounded';
import TuneRoundedIcon from '@mui/icons-material/TuneRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import BalanceRoundedIcon from '@mui/icons-material/BalanceRounded';

const seksi = [
  {
    label: 'Utama',
    items: [
      { text: 'Dasbor', icon: <DashboardRoundedIcon />, route: '/' },
    ],
  },
  {
    label: 'Master Data',
    items: [
      { text: 'Profil Perusahaan', icon: <BusinessRoundedIcon />, route: '/profil-perusahaan' },
      { text: 'Cabang', icon: <AccountTreeRoundedIcon />, route: '/cabang' },
      { text: 'Daftar Akun', icon: <ListAltRoundedIcon />, route: '/daftar-akun' },
    ],
  },
  {
    label: 'Transaksi',
    items: [
      { text: 'Kas & Bank', icon: <AccountBalanceWalletRoundedIcon />, route: '/kas-bank' },
      { text: 'Kas Masuk', icon: <SouthRoundedIcon />, route: '/kas-masuk' },
      { text: 'Kas Keluar', icon: <NorthRoundedIcon />, route: '/kas-keluar' },
      { text: 'Transfer Bank', icon: <SwapHorizRoundedIcon />, route: '/transfer-bank' },
    ],
  },
  {
    label: 'Laporan',
    items: [
      { text: 'Buku Besar', icon: <MenuBookRoundedIcon />, route: '/buku-besar' },
    ],
  },
];

export default function MenuContent() {
  const currentPath = window.location.pathname;

  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
      <List dense disablePadding>
        {seksi.map((bagian) => (
          <Box key={bagian.label}>
            <Typography
              variant="caption"
              sx={{
                display: 'block',
                px: 1.5,
                pt: 1.5,
                pb: 0.5,
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'text.disabled',
                fontSize: '0.65rem',
              }}
            >
              {bagian.label}
            </Typography>

            {bagian.items.map((item, index) => (
              <ListItem key={index} disablePadding sx={{ display: 'block' }}>
                <ListItemButton
                  selected={currentPath === item.route}
                  onClick={() => router.visit(item.route)}
                  sx={{ borderRadius: 1.5, mb: 0.25 }}
                >
                  <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{ fontSize: '0.8rem' }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </Box>
        ))}
      </List>
    </Stack>
  );
}