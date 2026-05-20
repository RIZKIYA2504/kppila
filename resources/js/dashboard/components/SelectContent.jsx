import MuiAvatar from '@mui/material/Avatar';
import MuiListItemAvatar from '@mui/material/ListItemAvatar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const Avatar = styled(MuiAvatar)(({ theme }) => ({
  width: 28,
  height: 28,
  backgroundColor: (theme.vars || theme).palette.background.paper,
  color: (theme.vars || theme).palette.text.secondary,
  border: `1px solid ${(theme.vars || theme).palette.divider}`,
}));

const ListItemAvatar = styled(MuiListItemAvatar)({
  minWidth: 0,
  marginRight: 12,
});

export default function SelectContent() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1 }}>
      <ListItemAvatar>
        <Avatar alt="KPPILA">
          <img
            src="/PILA.JPEG"
            alt="KPPILA Logo"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => { e.target.style.display = 'none' }}
          />
        </Avatar>
      </ListItemAvatar>
      <Box>
        <Typography variant="body2" sx={{ fontWeight: 600 }}>
          KPPILA
        </Typography>
        {/* <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          Web app
        </Typography> */}
      </Box>
    </Box>
  );
}