import { Employee, AttendanceRecord } from '../types';
import sampleData from '../data/sampleData.json';

// This will be replaced with your actual API URL
const API_BASE_URL = '/api'; // Replace with your ZKTeco API URL

class DataService {
  // Employee methods
  async getEmployees(): Promise<Employee[]> {
    try {
      // TODO: Replace with actual API call when ready
      // const response = await fetch(`${API_BASE_URL}/employees`);
      // return await response.json();
      
      // For now, return sample data
      return sampleData.employees;
    } catch (error) {
      console.error('Error fetching employees:', error);
      throw error;
    }
  }

  async addEmployee(employee: Omit<Employee, 'id'>): Promise<Employee> {
    try {
      // TODO: Replace with actual API call when ready
      // const response = await fetch(`${API_BASE_URL}/employees`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(employee)
      // });
      // return await response.json();
      
      // For now, simulate adding employee
      const newEmployee: Employee = {
        ...employee,
        id: Date.now().toString()
      };
      return newEmployee;
    } catch (error) {
      console.error('Error adding employee:', error);
      throw error;
    }
  }

  async updateEmployee(id: string, employee: Partial<Employee>): Promise<Employee> {
    try {
      // TODO: Replace with actual API call when ready
      // const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(employee)
      // });
      // return await response.json();
      
      // For now, simulate update
      return { id, ...employee } as Employee;
    } catch (error) {
      console.error('Error updating employee:', error);
      throw error;
    }
  }

  async deleteEmployee(id: string): Promise<void> {
    try {
      // TODO: Replace with actual API call when ready
      // await fetch(`${API_BASE_URL}/employees/${id}`, {
      //   method: 'DELETE'
      // });
      
      // For now, simulate deletion
      console.log(`Employee ${id} deleted`);
    } catch (error) {
      console.error('Error deleting employee:', error);
      throw error;
    }
  }

  // Attendance methods
  async getAttendanceRecords(filters?: {
    employeeId?: string;
    startDate?: string;
    endDate?: string;
    shift?: string;
  }): Promise<AttendanceRecord[]> {
    try {
      // TODO: Replace with actual API call when ready
      // const queryParams = new URLSearchParams(filters as any);
      // const response = await fetch(`${API_BASE_URL}/attendance?${queryParams}`);
      // return await response.json();
      
      // For now, return sample data with basic filtering
      let records = sampleData.attendanceRecords;
      
      if (filters?.employeeId) {
        records = records.filter(record => record.employeeId === filters.employeeId);
      }
      
      if (filters?.shift) {
        records = records.filter(record => record.shift === filters.shift);
      }
      
      return records;
    } catch (error) {
      console.error('Error fetching attendance records:', error);
      throw error;
    }
  }

  async getAttendanceSummary(): Promise<{
    totalEmployees: number;
    presentToday: number;
    onTimeArrivals: number;
    lateArrivals: number;
  }> {
    try {
      // TODO: Replace with actual API call when ready
      // const response = await fetch(`${API_BASE_URL}/attendance/summary`);
      // return await response.json();
      
      // For now, return mock summary
      return {
        totalEmployees: sampleData.employees.length,
        presentToday: sampleData.attendanceRecords.length,
        onTimeArrivals: 2,
        lateArrivals: 1
      };
    } catch (error) {
      console.error('Error fetching attendance summary:', error);
      throw error;
    }
  }
}

export const dataService = new DataService();