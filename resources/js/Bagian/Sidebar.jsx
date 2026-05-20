import {
    Drawer, List, ListItem, ListItemButton,
    ListItemIcon, ListItemText, Toolbar, Typography, Box
} from '@mui/material'
import DashboardIcon from '@mui/icons-material/Dashboard'
import AnalyticsIcon from '@mui/icons-material/Analytics'
import PeopleIcon from '@mui/icons-material/People'
import TaskIcon from '@mui/icons-material/Task'
import SettingsIcon from '@mui/icons-material/Settings'
import InfoIcon from '@mui/icons-material/Info'
import FeedbackIcon from '@mui/icons-material/Feedback'

const drawerWidth = 240

const menuItems = [
    { text: 'Home', icon: <DashboardIcon /> },
    { text: 'Analytics', icon: <AnalyticsIcon /> },
    { text: 'Clients', icon: <PeopleIcon /> },
    { text: 'Tasks', icon: <TaskIcon /> },
]

const bottomItems = [
    { text: 'Settings', icon: <SettingsIcon /> },
    { text: 'About', icon: <InfoIcon /> },
    { text: 'Feedback', icon: <FeedbackIcon /> },
]

export default function Sidebar() {
    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    backgroundColor: '#1e293b',
                    color: 'white',
                },
            }}
        >
            <Toolbar>
                <Typography variant="h6" fontWeight="bold" color="white">
                    Sitemark-web
                </Typography>
            </Toolbar>

            <Box sx={{ overflow: 'auto', flexGrow: 1 }}>
                <List>
                    {menuItems.map((item) => (
                        <ListItem key={item.text} disablePadding>
                            <ListItemButton sx={{ '&:hover': { backgroundColor: '#334155' } }}>
                                <ListItemIcon sx={{ color: 'white' }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.text} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Box>

            <List>
                {bottomItems.map((item) => (
                    <ListItem key={item.text} disablePadding>
                        <ListItemButton sx={{ '&:hover': { backgroundColor: '#334155' } }}>
                            <ListItemIcon sx={{ color: 'white' }}>
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText primary={item.text} />
                        </ListItemButton>
                    </ListItem>
                ))}
            </List>
        </Drawer>
    )
}