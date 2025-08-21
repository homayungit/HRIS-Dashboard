import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  CircularProgress
} from '@mui/material';
import {
  People,
  Schedule,
  CheckCircle,
  Warning,
  CalendarToday,
  TrendingUp,
  Computer,
  Storage,
  Sync,
  Security
} from '@mui/icons-material';
import { dataService } from '../../services/dataService';

interface DashboardStats {
  totalEmployees: number;
  presentToday: number;
  onTimeArrivals: number;
  lateArrivals: number;
}

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalEmployees: 0,
    presentToday: 0,
    onTimeArrivals: 0,
    lateArrivals: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const summary = await dataService.getAttendanceSummary();
        setStats(summary);
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Employees',
      value: stats.totalEmployees,
      icon: <People sx={{ fontSize: 40 }} />,
      color: '#1976d2',
      bgColor: '#e3f2fd'
    },
    {
      title: 'Present Today',
      value: stats.presentToday,
      icon: <CheckCircle sx={{ fontSize: 40 }} />,
      color: '#2e7d32',
      bgColor: '#e8f5e8'
    },
    {
      title: 'On Time Arrivals',
      value: stats.onTimeArrivals,
      icon: <Schedule sx={{ fontSize: 40 }} />,
      color: '#ed6c02',
      bgColor: '#fff3e0'
    },
    {
      title: 'Late Arrivals',
      value: stats.lateArrivals,
      icon: <Warning sx={{ fontSize: 40 }} />,
      color: '#d32f2f',
      bgColor: '#ffebee'
    }
  ];

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            ZKTeco Biometric System Overview
          </Typography>
        </Box>
        <Chip
          icon={<CalendarToday />}
          label={new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
          variant="outlined"
          color="primary"
        />
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index} component="div">
            <Card elevation={2}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {card.title}
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {card.value}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      backgroundColor: card.bgColor,
                      color: card.color,
                      p: 2,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    {card.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions and System Status */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <TrendingUp sx={{ mr: 1, color: 'primary.main' }} />
              Quick Actions
            </Typography>
            <List>
              <ListItem button sx={{ borderRadius: 1, mb: 1 }}>
                <ListItemText
                  primary="View Today's Attendance"
                  secondary="Check who's present today"
                />
              </ListItem>
              <ListItem button sx={{ borderRadius: 1, mb: 1 }}>
                <ListItemText
                  primary="Generate Report"
                  secondary="Create attendance reports"
                />
              </ListItem>
              <ListItem button sx={{ borderRadius: 1 }}>
                <ListItemText
                  primary="Add New Employee"
                  secondary="Register new staff member"
                />
              </ListItem>
            </List>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              System Status
            </Typography>
            <List>
              <ListItem>
                <ListItemIcon>
                  <Computer />
                </ListItemIcon>
                <ListItemText primary="ZKTeco Device" />
                <Chip
                  label="Connected"
                  color="success"
                  size="small"
                  icon={<CheckCircle />}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Storage />
                </ListItemIcon>
                <ListItemText primary="Database" />
                <Chip
                  label="Online"
                  color="success"
                  size="small"
                  icon={<CheckCircle />}
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Sync />
                </ListItemIcon>
                <ListItemText primary="Last Sync" />
                <Typography variant="body2" color="text.secondary">
                  2 minutes ago
                </Typography>
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Security />
                </ListItemIcon>
                <ListItemText primary="PC Authorization" />
                <Chip
                  label="Authorized"
                  color="success"
                  size="small"
                  icon={<CheckCircle />}
                />
              </ListItem>
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;