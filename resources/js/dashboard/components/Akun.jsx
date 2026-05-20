import Avatar from '@mui/material/Avatar';
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SelectContent from './SelectContent';
import MenuContent from './MenuContent';
import OptionsMenu from './OptionsMenu';
import './Akun.css';

const drawerWidth = 240;

export default function Akun({ auth }) {
  return (
    <MuiDrawer
      variant="permanent"
      className="akun-drawer"
      sx={{
        display: { xs: 'none', md: 'block' },
        [`& .${drawerClasses.paper}`]: {
          backgroundColor: 'background.paper',
        },
      }}
    >
      <Box className="akun-header">
        <SelectContent />
      </Box>

      <Divider />

      <Box className="akun-content">
        <MenuContent />
        {/* <CardAlert /> */}
      </Box>

      <Stack direction="row" className="akun-footer">
        <Avatar
          sizes="small"
          alt={auth?.user?.name}
          className="akun-avatar"
        >
          {auth?.user?.name?.charAt(0).toUpperCase()}
        </Avatar>

        <Box className="akun-user">
          <Typography variant="body2" className="akun-username">
            {auth?.user?.name}
          </Typography>
          <Typography variant="caption" className="akun-email">
            {auth?.user?.email}
          </Typography>
        </Box>

        <OptionsMenu />
      </Stack>
    </MuiDrawer>
  );
}