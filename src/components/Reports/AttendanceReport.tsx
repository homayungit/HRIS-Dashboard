import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
  CardContent,
  CardHeader,
  MenuItem,
  Chip,
  CircularProgress,
  Divider,
  Grid
} from '@mui/material';
import {
  Download,
  FilterList,
  Assessment,
  Search
} from '@mui/icons-material';
import { dataService } from '../../services/dataService';
import { AttendanceRecord, Employee } from '../../types';

const AttendanceReport: React.FC = () => {
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({
    employeeId: '',
    startDate: '',
    endDate: '',
    shift: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const [recordsData, employeesData] = await Promise.all([
        dataService.getAttendanceRecords(filters),
        dataService.getEmployees()
      ]);
      setAttendanceRecords(recordsData);
      setEmployees(employeesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const applyFilters = () => {
    fetchData();
  };

  const exportToCSV = () => {
    const headers = [
      'ID', 'Name', 'Department', 'Position', 'Date', 'Weekday', 'Shift',
      'Check In', 'Check Out', 'Worked Hour'
    ];

    const csvContent = [
      headers.join(','),
      ...attendanceRecords.map(record => [
        record.employeeId,
        record.employeeName,
        record.department,
        record.position,
        record.date,
        record.weekday,
        record.shift,
        record.checkIn,
        record.checkOut,
        record.workedHour
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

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
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Attendance Report
          </Typography>
          <Typography variant="body1" color="text.secondary">
            View and export employee attendance records
          </Typography>
        </Box>
        <Button
          onClick={exportToCSV}
          variant="contained"
          startIcon={<Download />}
          size="large"
          color="success"
        >
          Export CSV
        </Button>
      </Box>

      {/* Filters */}
      <Card elevation={2} sx={{ mb: 3 }}>
        <CardHeader
          avatar={<FilterList color="primary" />}
          title="Filters"
          titleTypographyProps={{ variant: 'h6', fontWeight: 'bold' }}
        />
        <Divider />
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                select
                label="Employee"
                value={filters.employeeId}
                onChange={(e) => handleFilterChange('employeeId', e.target.value)}
                variant="outlined"
                size="small"
                helperText="Select employee"
              >
                <MenuItem value="" disabled>
                  All Employees
                </MenuItem>
                {employees.map(employee => (
                  <MenuItem key={employee.id} value={employee.id}>
                    {employee.name}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                type="date"
                label="Start Date"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
                variant="outlined"
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                type="date"
                label="End Date"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
                variant="outlined"
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                select
                label="Shift"
                value={filters.shift}
                onChange={(e) => handleFilterChange('shift', e.target.value)}
                variant="outlined"
                size="small"
                helperText="Select shift type"
              >
                <MenuItem value="">
                  All Shifts
                </MenuItem>
                <MenuItem value="DAY SHIFT">
                  Day Shift
                </MenuItem>
                <MenuItem value="NIGHT SHIFT">
                  Night Shift
                </MenuItem>
              </TextField>
            </Grid>
          </Grid>
          <Box sx={{ mt: 2 }}>
            <Button
              onClick={applyFilters}
              variant="contained"
              startIcon={<Search />}
            >
              Apply Filters
            </Button>
          </Box>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <Card elevation={2}>
        <CardHeader
          avatar={<Assessment color="primary" />}
          title={`Attendance Records (${attendanceRecords.length})`}
          titleTypographyProps={{ variant: 'h6', fontWeight: 'bold' }}
        />
        <Divider />
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.50' }}>
                <TableCell><strong>ID</strong></TableCell>
                <TableCell><strong>Name</strong></TableCell>
                <TableCell><strong>Department</strong></TableCell>
                <TableCell><strong>Position</strong></TableCell>
                <TableCell><strong>Date</strong></TableCell>
                <TableCell><strong>Weekday</strong></TableCell>
                <TableCell><strong>Shift</strong></TableCell>
                <TableCell><strong>Check In</strong></TableCell>
                <TableCell><strong>Check Out</strong></TableCell>
                <TableCell><strong>Worked Hour</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {attendanceRecords.map((record) => (
                <TableRow key={record.id} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {record.employeeId}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {record.employeeName}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={record.department}
                      size="small"
                      color="primary"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {record.position}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {record.date}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {record.weekday}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={record.shift}
                      size="small"
                      color={record.shift === 'DAY SHIFT' ? 'info' : 'secondary'}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="success.main">
                      {record.checkIn}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="error.main">
                      {record.checkOut}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {record.workedHour}
                    </Typography>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        
        {attendanceRecords.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Assessment sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No attendance records found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your filter criteria to see more results.
            </Typography>
          </Box>
        )}
      </Card>
    </Box>
  );
};

export default AttendanceReport;