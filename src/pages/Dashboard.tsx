import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import type { Employee } from '../types';
import { employeeService } from '../services/employeeService';
import EmployeeTable from '../components/EmployeeTable';
import './Dashboard.css';
import EmployeeModal from '../components/EmployeeModal';
import SearchAndFilter from '../components/SearchAndFilter';

const Dashboard: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [filteredEmployees, setFilteredEmployees] = useState<Employee[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('');
  const { logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadEmployees();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [employees, searchTerm, genderFilter, statusFilter]);

  const loadEmployees = () => {
    const allEmployees = employeeService.getAllEmployees();
    setEmployees(allEmployees);
  };

  const applyFilters = () => {
    let filtered = [...employees];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter((emp) =>
        emp.fullName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Gender filter
    if (genderFilter) {
      filtered = filtered.filter((emp) => emp.gender === genderFilter);
    }

    // Status filter
    if (statusFilter) {
      const isActive = statusFilter === 'active';
      filtered = filtered.filter((emp) => emp.isActive === isActive);
    }

    setFilteredEmployees(filtered);
  };

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowModal(true);
  };

  const handleEditEmployee = (employee: Employee) => {
    setEditingEmployee(employee);
    setShowModal(true);
  };

  const handleDeleteEmployee = (id: string) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      employeeService.deleteEmployee(id);
      loadEmployees();
    }
  };

  const handleSaveEmployee = (employeeData: Omit<Employee, 'id'>) => {
    if (editingEmployee) {
      employeeService.updateEmployee(editingEmployee.id, employeeData);
    } else {
      employeeService.addEmployee(employeeData);
    }
    loadEmployees();
    setShowModal(false);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const activeCount = employees.filter((emp) => emp.isActive).length;
  const inactiveCount = employees.length - activeCount;

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Employee Management Dashboard</h1>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        <div className="stats-section">
          <div className="stat-card">
            <h3>Total Employees</h3>
            <p className="stat-number">{employees.length}</p>
          </div>
          <div className="stat-card stat-active">
            <h3>Active Employees</h3>
            <p className="stat-number">{activeCount}</p>
          </div>
          <div className="stat-card stat-inactive">
            <h3>Inactive Employees</h3>
            <p className="stat-number">{inactiveCount}</p>
          </div>
        </div>

        <SearchAndFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          genderFilter={genderFilter}
          onGenderFilterChange={setGenderFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
        />

        <div className="actions-section">
          <button onClick={handleAddEmployee} className="add-button">
            + Add Employee
          </button>
          <button onClick={handlePrint} className="print-button">
            🖨️ Print List
          </button>
        </div>

        {filteredEmployees.length === 0 ? (
          <div className="empty-state">
            <p>No employees found</p>
          </div>
        ) : (
          <EmployeeTable
            employees={filteredEmployees}
            onEdit={handleEditEmployee}
            onDelete={handleDeleteEmployee}
          />
        )}
      </div>

      {showModal && (
        <EmployeeModal
          employee={editingEmployee}
          onSave={handleSaveEmployee}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
