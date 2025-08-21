export interface Employee {
  id: string;
  name: string;
  department: string;
  position: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  position: string;
  date: string;
  weekday: string;
  checkIn: string;
  clockOut: string;
  clockIn: string;
  clockOut2: string;
  clockIn2: string;
  breakLunchOut: string;
  breakLunchIn: string;
  clockOut3: string;
  clockIn3: string;
  checkOut: string;
  workedHour: string;
  shift: 'DAY SHIFT' | 'NIGHT SHIFT';
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'user';
  createdAt: string;
}

export interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  register: (username: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

export interface PCFingerprint {
  userAgent: string;
  screen: string;
  timezone: string;
  language: string;
  platform: string;
}