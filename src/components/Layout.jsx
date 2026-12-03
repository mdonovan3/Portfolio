import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  IconButton,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  CssBaseline,
} from '@mui/material';
import {
  Menu as MenuIcon,
  ChevronLeft,
  Home,
  Description,
  Work,
  ExpandLess,
  ExpandMore,
  Apps,
  Code,
  ImportantDevices,
  GitHub,
  Web,
  AccountTree,
  Storage,
  Biotech,
  Receipt,
  SmartToy,
} from '@mui/icons-material';

const drawerWidth = 280;

const Layout = () => {
  const [open, setOpen] = useState(true);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [gistsOpen, setGistsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleDrawer = () => {
    setOpen(!open);
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: '#17191c',
          borderBottom: '1px solid #2e3237',
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="toggle drawer"
            onClick={toggleDrawer}
            edge="start"
            sx={{ mr: 2 }}
          >
            {open ? <ChevronLeft /> : <MenuIcon />}
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Martin Donovan - Data Analyst Portfolio
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        open={open}
        sx={{
          width: open ? drawerWidth : 60,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: open ? drawerWidth : 60,
            boxSizing: 'border-box',
            transition: 'width 0.3s',
            overflowX: 'hidden',
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto', mt: 2 }}>
          <List>
            <ListItemButton
              onClick={() => handleNavigation('/')}
              selected={isActive('/')}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                <Home />
              </ListItemIcon>
              {open && <ListItemText primary="Home" />}
            </ListItemButton>

            <ListItemButton
              onClick={() => handleNavigation('/resume')}
              selected={isActive('/resume')}
              sx={{
                '&.Mui-selected': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                <Description />
              </ListItemIcon>
              {open && <ListItemText primary="Resume" />}
            </ListItemButton>

            <ListItemButton
              onClick={() => setProjectsOpen(!projectsOpen)}
            >
              <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                <Work />
              </ListItemIcon>
              {open && (
                <>
                  <ListItemText primary="Projects" />
                  {projectsOpen ? <ExpandLess /> : <ExpandMore />}
                </>
              )}
            </ListItemButton>

            {open && (
              <Collapse in={projectsOpen} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                      <ListItemButton
                    sx={{ pl: 4 }}
                    onClick={() => handleNavigation('/projects/inventory-infrastructure')}
                    selected={isActive('/projects/inventory-infrastructure')}
                  >
                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                      <ImportantDevices />
                    </ListItemIcon>
                    <ListItemText primary="Inventory Management Infrastructure" />
                  </ListItemButton>
                  <ListItemButton
                    sx={{ pl: 4 }}
                    onClick={() => handleNavigation('/projects/data-architecture')}
                    selected={isActive('/projects/data-architecture')}
                  >
                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                      <AccountTree />
                    </ListItemIcon>
                    <ListItemText primary="Data Architecture" />
                  </ListItemButton>
                  <ListItemButton
                    sx={{ pl: 4 }}
                    onClick={() => handleNavigation('/projects/de-pipeline')}
                    selected={isActive('/projects/de-pipeline')}
                  >
                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                      <Storage />
                    </ListItemIcon>
                    <ListItemText primary="Analytics Engineering" />
                  </ListItemButton>
                  <ListItemButton
                    sx={{ pl: 4 }}
                    onClick={() => handleNavigation('/projects/tipout-ops')}
                    selected={isActive('/projects/tipout-ops')}
                  >
                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                      <Receipt />
                    </ListItemIcon>
                    <ListItemText primary="Tipout Ops Pipeline" />
                  </ListItemButton>
                  <ListItemButton
                    sx={{ pl: 4 }}
                    onClick={() => handleNavigation('/projects/epi-pipeline')}
                    selected={isActive('/projects/epi-pipeline')}
                  >
                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                      <Biotech />
                    </ListItemIcon>
                    <ListItemText primary="Public Health Pipeline (early-stage)" />
                  </ListItemButton>
                  <ListItemButton
                    sx={{ pl: 4 }}
                    onClick={() => handleNavigation('/projects/wlm-react')}
                    selected={isActive('/projects/wlm-react')}
                  >
                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                      <Web />
                    </ListItemIcon>
                    <ListItemText primary="WLM React App" />
                  </ListItemButton>
                  <ListItemButton
                    sx={{ pl: 4 }}
                    onClick={() => handleNavigation('/projects/shiny-apps')}
                    selected={isActive('/projects/shiny-apps')}
                  >
                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                      <Apps />
                    </ListItemIcon>
                    <ListItemText primary="R Shiny Apps" />
                  </ListItemButton>

                  <ListItemButton
                    sx={{ pl: 4 }}
                    onClick={() => setGistsOpen(!gistsOpen)}
                  >
                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                      <Code />
                    </ListItemIcon>
                    <ListItemText primary="GitHub Gists" />
                    {gistsOpen ? <ExpandLess /> : <ExpandMore />}
                  </ListItemButton>

                  <Collapse in={gistsOpen} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                      <ListItemButton
                        sx={{ pl: 8 }}
                        onClick={() => handleNavigation('/projects/gists/sql')}
                        selected={isActive('/projects/gists/sql')}
                      >
                        <ListItemText primary="SQL" />
                      </ListItemButton>
                      <ListItemButton
                        sx={{ pl: 8 }}
                        onClick={() => handleNavigation('/projects/gists/r')}
                        selected={isActive('/projects/gists/r')}
                      >
                        <ListItemText primary="R" />
                      </ListItemButton>
                      <ListItemButton
                        sx={{ pl: 8 }}
                        onClick={() => handleNavigation('/projects/gists/node')}
                        selected={isActive('/projects/gists/node')}
                      >
                        <ListItemText primary="Node.js" />
                      </ListItemButton>
                    </List>
                  </Collapse>

                  <ListItemButton
                    sx={{ pl: 4 }}
                    onClick={() => handleNavigation('/projects/repositories')}
                    selected={isActive('/projects/repositories')}
                  >
                    <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                      <GitHub />
                    </ListItemIcon>
                    <ListItemText primary="GitHub Repos" />
                  </ListItemButton>
                </List>
              </Collapse>
            )}
            <ListItemButton
              onClick={() => handleNavigation('/ai-profile')}
              selected={isActive('/ai-profile')}
              sx={{ '&.Mui-selected': { backgroundColor: 'rgba(255, 255, 255, 0.1)' } }}
            >
              <ListItemIcon sx={{ color: 'white', minWidth: 40 }}>
                <SmartToy />
              </ListItemIcon>
              {open && <ListItemText primary="AI Profile" />}
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          backgroundColor: '#2a2d31',
          minHeight: '100vh',
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;
