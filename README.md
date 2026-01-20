# Employee Management System

A comprehensive React-based Employee Management System with authentication, CRUD operations, search, and filtering capabilities.

## Features

### ✅ Authentication
- Login page with mock authentication
- Protected routes (Dashboard accessible only after login)
- Session persistence using localStorage
- Demo credentials: `admin` / `admin123`

### ✅ Employee Management Dashboard

#### Dashboard Summary
- Total number of employees
- Active employees count
- Inactive employees count

#### Employee List
- Interactive table with the following columns:
  - Employee ID
  - Profile Image
  - Full Name
  - Gender
  - Date of Birth
  - State
  - Active/Inactive Status
  - Action buttons (Edit, Delete)

#### Employee Form (Add/Edit)
- Full Name (required, min 3 characters)
- Gender (Male, Female, Other)
- Date of Birth (required, age validation 18-100)
- Profile Image with preview:
  - File upload support
  - URL input support
  - Image preview before saving
- State dropdown (Indian states)
- Active/Inactive status toggle
- Complete form validation

### ✅ Actions and Features
- **Add Employee**: Add new employees with complete details
- **Edit Employee**: Modify existing employee information
- **Delete Employee**: Remove employees with confirmation dialog
- **Print List**: Print the employee list (print-optimized layout)

### ✅ Search and Filter
- **Search**: Search employees by name (case-insensitive)
- **Filter by Gender**: Filter employees by Male, Female, or Other
- **Filter by Status**: Filter employees by Active or Inactive
- **Combined Filters**: All filters work together seamlessly
- **Clear Filters**: Quick reset button for all filters

### ✅ UI/UX
- Modern, clean interface with gradient accents
- Responsive design (works on desktop and mobile)
- Smooth transitions and hover effects
- Proper spacing and typography
- Loading states
- Empty states
- Error messages
- Form validation feedback
- Print-friendly layout

## Technical Stack

- **React 18** with TypeScript
- **React Router v6** for navigation
- **Vite** for fast development and building
- **Context API** for state management
- **LocalStorage** for data persistence
- **CSS3** with modern layouts (Grid, Flexbox)

## Project Structure

```
src/
├── components/
│   ├── EmployeeModal.tsx      # Add/Edit employee form modal
│   ├── EmployeeModal.css
│   ├── EmployeeTable.tsx      # Employee list table
│   ├── EmployeeTable.css
│   ├── ProtectedRoute.tsx     # Route protection component
│   ├── SearchAndFilter.tsx    # Search and filter controls
│   └── SearchAndFilter.css
├── context/
│   └── AuthContext.tsx        # Authentication context
├── pages/
│   ├── Login.tsx              # Login page
│   ├── Login.css
│   ├── Dashboard.tsx          # Main dashboard
│   └── Dashboard.css
├── services/
│   └── employeeService.ts     # Employee CRUD operations
├── types/
│   └── index.ts               # TypeScript type definitions
├── constants/
│   └── index.ts               # Application constants
├── App.tsx                    # Main app with routing
├── App.css
├── main.tsx                   # Application entry point
└── index.css                  # Global styles
```

## Installation and Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

4. **Login:**
   - Username: `admin`
   - Password: `admin123`

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Data Storage

- Employee data is stored in browser's localStorage
- Data persists across sessions
- Initial mock data includes 8 sample employees
- All CRUD operations update localStorage automatically

## Features Walkthrough

### 1. Login
- Enter credentials (username: `admin`, password: `admin123`)
- Click "Sign In"
- Redirected to Dashboard on success

### 2. View Employees
- Dashboard displays statistics and employee list
- View all employee details in a clean table format

### 3. Add Employee
- Click "+ Add Employee" button
- Fill in all required fields
- Upload image or provide URL
- See image preview before saving
- Click "Add Employee" to save

### 4. Edit Employee
- Click edit button (✏️) on any employee row
- Modify details in the form
- Click "Update Employee" to save changes

### 5. Delete Employee
- Click delete button (🗑️) on any employee row
- Confirm deletion in the dialog
- Employee is removed from the list

### 6. Search and Filter
- Use search box to find employees by name
- Select gender filter to show specific gender
- Select status filter to show active/inactive
- Click "Clear Filters" to reset all filters

### 7. Print
- Click "🖨️ Print List" button
- Browser print dialog opens
- Layout optimized for printing (removes buttons, filters)

### 8. Logout
- Click "Logout" button in header
- Redirected to login page
- Session cleared

## Form Validation

- **Full Name**: Required, minimum 3 characters
- **Date of Birth**: Required, age must be between 18-100 years
- **State**: Required, must select from dropdown
- **Profile Image**: Required, must be valid image (file upload or URL)
- **Image File**: Maximum 2MB size limit

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Backend API integration
- Advanced search (by multiple fields)
- Export to Excel/PDF
- Pagination for large datasets
- Role-based access control
- Employee photo cropping
- Bulk operations
- Email notifications
- Advanced analytics

## License

MIT License

---

**Developed with ❤️ using React + TypeScript + Vite**
