import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Typography,
  Box,
  Divider
} from '@mui/material';
import {
  ExpandLess,
  ExpandMore,
  PersonAdd,
  People,
  Assessment,
  CalendarToday,
  BarChart,
  Security,
  PersonOutline,
  Timeline,
  Dashboard as DashboardIcon
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  children?: MenuItem[];
  path?: string;
}

const menuItems: MenuItem[] = [
  {
    id: 'entry-form',
    label: 'Entry Form',
    icon: <PersonAdd />,
    children: [
      {
        id: 'add-employee',
        label: 'Add Employee',
        icon: <PersonAdd />,
        path: '/admin/entry-form/add-employee'
      },
      {
        id: 'manage-employees',
        label: 'Manage Employees',
        icon: <People />,
        path: '/admin/entry-form/manage-employees'
      }
    ]
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: <Assessment />,
    children: [
      {
        id: 'attendance-report',
        label: 'Attendance Report',
        icon: <CalendarToday />,
        path: '/admin/reports/attendance'
      },
      {
        id: 'daily-report',
        label: 'Daily Report',
        icon: <Timeline />,
        path: '/admin/reports/daily'
      },
      {
        id: 'employee-summary',
        label: 'Employee Summary',
        icon: <BarChart />,
        path: '/admin/reports/summary'
      }
    ]
  },
  {
    id: 'authentication',
    label: 'Authentication',
    icon: <Security />,
    children: [
      {
        id: 'user-management',
        label: 'User Management',
        icon: <PersonOutline />,
        path: '/admin/auth/users'
      },
      {
        id: 'login-logs',
        label: 'Login Logs',
        icon: <Timeline />,
        path: '/admin/auth/logs'
      }
    ]
  }
];

const Sidebar: React.FC = () => {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const location = useLocation();

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => {
      if (prev.includes(itemId)) {
        // If clicking on an open item, close it
        return prev.filter(id => id !== itemId);
      } else {
        // If clicking on a closed item, close all others and open this one
        return [itemId];
      }
    });
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const isExpanded = expandedItems.includes(item.id);
    const isActive = item.path === location.pathname;
    const hasChildren = item.children && item.children.length > 0;

    return (
      <React.Fragment key={item.id}>
        <ListItem disablePadding sx={{ pl: level * 2 }}>
          {item.path ? (
            <ListItemButton
              component={Link}
              to={item.path}
              selected={isActive}
              sx={{
                borderRadius: 1,
                mx: 1,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'white',
                  },
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          ) : (
            <ListItemButton
              onClick={() => toggleExpanded(item.id)}
              sx={{
                borderRadius: 1,
                mx: 1,
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
              {hasChildren && (isExpanded ? <ExpandLess /> : <ExpandMore />)}
            </ListItemButton>
          )}
        </ListItem>
        
        {hasChildren && (
          <Collapse in={isExpanded} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              {item.children!.map(child => renderMenuItem(child, level + 1))}
            </List>
          </Collapse>
        )}
      </React.Fragment>
    );
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 260,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 260,
          boxSizing: 'border-box',
          backgroundColor: '#f8f9fa',
        },
      }}
    >
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h5" fontWeight="bold" color="primary">
          HRIS Admin
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Biometric System
        </Typography>
      </Box>
      
      <Divider />
      
      <List sx={{ px: 1, py: 2 }}>
        <ListItem disablePadding>
          <ListItemButton
            component={Link}
            to="/admin/dashboard"
            selected={location.pathname === '/admin/dashboard'}
            sx={{
              borderRadius: 1,
              mx: 1,
              mb: 2,
              '&.Mui-selected': {
                backgroundColor: 'primary.main',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'primary.dark',
                },
                '& .MuiListItemIcon-root': {
                  color: 'white',
                },
              },
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <DashboardIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
        </ListItem>
        
        {menuItems.map(item => renderMenuItem(item))}
      </List>
    </Drawer>
  );
};

export default Sidebar;