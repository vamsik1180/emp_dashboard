import type { Employee } from '../types';

const STORAGE_KEY = 'employees';

// Mock initial data
const initialEmployees: Employee[] = [
  {
    id: '1',
    fullName: 'Rajesh Kumar',
    gender: 'Male',
    dateOfBirth: '1990-05-15',
    profileImage: 'https://i.pravatar.cc/150?img=12',
    state: 'Maharashtra',
    isActive: true,
  },
  {
    id: '2',
    fullName: 'Priya Sharma',
    gender: 'Female',
    dateOfBirth: '1992-08-20',
    profileImage: 'https://i.pravatar.cc/150?img=45',
    state: 'Delhi',
    isActive: true,
  },
  {
    id: '3',
    fullName: 'Amit Patel',
    gender: 'Male',
    dateOfBirth: '1988-03-10',
    profileImage: 'https://i.pravatar.cc/150?img=33',
    state: 'Gujarat',
    isActive: false,
  },
  {
    id: '4',
    fullName: 'Sneha Reddy',
    gender: 'Female',
    dateOfBirth: '1995-11-25',
    profileImage: 'https://i.pravatar.cc/150?img=48',
    state: 'Telangana',
    isActive: true,
  },
  {
    id: '5',
    fullName: 'Vikram Singh',
    gender: 'Male',
    dateOfBirth: '1987-07-18',
    profileImage: 'https://i.pravatar.cc/150?img=15',
    state: 'Rajasthan',
    isActive: true,
  },
  {
    id: '6',
    fullName: 'Anjali Mehta',
    gender: 'Female',
    dateOfBirth: '1993-02-14',
    profileImage: 'https://i.pravatar.cc/150?img=47',
    state: 'Karnataka',
    isActive: false,
  },
  {
    id: '7',
    fullName: 'Suresh Nair',
    gender: 'Male',
    dateOfBirth: '1991-09-30',
    profileImage: 'https://i.pravatar.cc/150?img=51',
    state: 'Kerala',
    isActive: true,
  },
  {
    id: '8',
    fullName: 'Kavita Desai',
    gender: 'Female',
    dateOfBirth: '1989-12-05',
    profileImage: 'https://i.pravatar.cc/150?img=44',
    state: 'Gujarat',
    isActive: true,
  },
];

// Initialize localStorage with mock data if not present
const initializeStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialEmployees));
  }
};

export const employeeService = {
  getAllEmployees: (): Employee[] => {
    initializeStorage();
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  },

  getEmployeeById: (id: string): Employee | undefined => {
    const employees = employeeService.getAllEmployees();
    return employees.find((emp) => emp.id === id);
  },

  addEmployee: (employee: Omit<Employee, 'id'>): Employee => {
    const employees = employeeService.getAllEmployees();
    const newEmployee = {
      ...employee,
      id: Date.now().toString(),
    };
    employees.push(newEmployee);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    return newEmployee;
  },

  updateEmployee: (id: string, employee: Partial<Employee>): Employee | null => {
    const employees = employeeService.getAllEmployees();
    const index = employees.findIndex((emp) => emp.id === id);
    if (index === -1) return null;

    employees[index] = { ...employees[index], ...employee };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    return employees[index];
  },

  deleteEmployee: (id: string): boolean => {
    const employees = employeeService.getAllEmployees();
    const filtered = employees.filter((emp) => emp.id !== id);
    if (filtered.length === employees.length) return false;

    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    return true;
  },
};
