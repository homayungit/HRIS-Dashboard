import React, { useState } from 'react';
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
  Grid,
  Alert,
  Card,
  CardContent,
  CardHeader,
  MenuItem,
  CircularProgress,
  Divider
} from '@mui/material';
import {
  PersonAdd,
  Save,
  Refresh
} from '@mui/icons-material';
import { dataService } from '../../services/dataService';

const AddEmployee: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    department: '',
    position: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const departments = [
    'OFFICE STAFF',
    'IT DEPARTMENT',
    'HUMAN RESOURCES',
    'FINANCE',
    'OPERATIONS',
    'MARKETING',
    'SALES'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);

    try {
      await dataService.addEmployee(formData);
      setMessage({ type: 'success', text: 'Employee added successfully!' });
      setFormData({ name: '', department: '', position: '' });
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add employee. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', department: '', position: '' });
    setMessage(null);
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Add Employee
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Register a new employee in the system
        </Typography>
      </Box>

      {message && (
        <Alert 
          severity={message.type} 
          sx={{ mb: 3 }}
          onClose={() => setMessage(null)}
        >
          {message.text}
        </Alert>
      )}

      <Card elevation={2}>
        <CardHeader
          avatar={<PersonAdd color="primary" />}
          title="Employee Information"
          titleTypographyProps={{ variant: 'h6', fontWeight: 'bold' }}
        />
        <Divider />
        <CardContent>
          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  required
                  id="name"
                  name="name"
                  label="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter employee's full name"
                  variant="outlined"
                />
              </Grid>
              
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  required
                  id="position"
                  name="position"
                  label="Position"
                  value={formData.position}
                  onChange={handleInputChange}
                  placeholder="e.g., IT, Manager, Developer"
                  variant="outlined"
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  required
                  select
                  id="department"
                  name="department"
                  label="Department"
                  value={formData.department}
                  onChange={handleInputChange}
                  variant="outlined"
                  helperText="Please select a department"
                >
                  <MenuItem value="" disabled>
                    Select Department
                  </MenuItem>
                  {departments.map((dept) => (
                    <MenuItem key={dept} value={dept}>
                      {dept}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>

            <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={isLoading ? <CircularProgress size={20} /> : <Save />}
                disabled={isLoading}
                sx={{ minWidth: 150 }}
              >
                {isLoading ? 'Adding...' : 'Add Employee'}
              </Button>
              
              <Button
                type="button"
                variant="outlined"
                size="large"
                startIcon={<Refresh />}
                onClick={handleReset}
                disabled={isLoading}
              >
                Reset
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <Paper sx={{ mt: 3, p: 2, bgcolor: 'info.light', color: 'info.contrastText' }}>
        <Typography variant="subtitle2" gutterBottom fontWeight="bold">
          Note:
        </Typography>
        <Typography variant="body2">
          After adding an employee, they will need to register their biometric data on the ZKTeco device 
          before they can start using the attendance system.
        </Typography>
      </Paper>
    </Box>
  );
};

export default AddEmployee;