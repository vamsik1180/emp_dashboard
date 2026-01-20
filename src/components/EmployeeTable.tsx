import React from 'react';
import type { Employee } from '../types';
import './EmployeeTable.css';

interface EmployeeTableProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  onEdit,
  onDelete,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="table-container">
      <table className="employee-table">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Profile Image</th>
            <th>Full Name</th>
            <th>Gender</th>
            <th>Date of Birth</th>
            <th>State</th>
            <th>Status</th>
            <th className="no-print">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>#{employee.id}</td>
              <td>
                <img
                  src={employee.profileImage}
                  alt={employee.fullName}
                  className="profile-image"
                />
              </td>
              <td className="name-cell">{employee.fullName}</td>
              <td>{employee.gender}</td>
              <td>{formatDate(employee.dateOfBirth)}</td>
              <td>{employee.state}</td>
              <td>
                <span
                  className={`status-badge ${
                    employee.isActive ? 'status-active' : 'status-inactive'
                  }`}
                >
                  {employee.isActive ? 'Active' : 'Inactive'}
                </span>
              </td>
              <td className="actions-cell no-print">
                <button
                  onClick={() => onEdit(employee)}
                  className="action-button edit-button"
                  title="Edit"
                >
                  ✏️
                </button>
                <button
                  onClick={() => onDelete(employee.id)}
                  className="action-button delete-button"
                  title="Delete"
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
