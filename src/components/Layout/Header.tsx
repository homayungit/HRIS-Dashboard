import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Button,
  Chip
} from '@mui/material';
import {
  Logout,
  Person,
  Settings
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        backgroundColor: 'white',
        color: 'text.primary',
        boxShadow: 1,
        left: 260, // Start after sidebar
        width: 'calc(100% - 260px)' // Adjust width to account for sidebar
      }}
      elevation={0}
    >
      <Toolbar>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="div" color="primary" fontWeight="bold">
            ZKTeco Reporting System
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Biometric Attendance Management
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Chip
            icon={<Person />}
            label={`Welcome, ${user?.username}`}
            variant="outlined"
            color="primary"
          />
          
          <IconButton color="inherit">
            <Settings />
          </IconButton>
          
          <Button
            onClick={handleLogout}
            startIcon={<Logout />}
            color="error"
            variant="outlined"
            size="small"
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;