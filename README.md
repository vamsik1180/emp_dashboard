# Employee Management System

## 📋 Project Overview

A modern, full-featured Employee Management System built with React.js and TypeScript. This application provides a complete solution for managing employee records with authentication, CRUD operations, advanced search and filtering capabilities, and a responsive, user-friendly interface.

The system includes secure login functionality, a comprehensive dashboard with employee statistics, and intuitive forms for adding and editing employee information. All data is persisted locally using browser localStorage, making it a perfect demonstration of a production-ready frontend application.

## 🛠️ Tech Stack Used

### Frontend Framework & Libraries
- **React 18.3.1** - Modern UI library with hooks
- **TypeScript 5.6.2** - Type-safe JavaScript
- **React Router DOM 7.1.1** - Client-side routing and navigation
- **Vite 7.3.1** - Fast build tool and dev server

### Styling & UI
- **CSS3** - Modern styling with Flexbox and Grid
- **Custom CSS Modules** - Component-scoped styles
- **Responsive Design** - Mobile-first approach

### Development Tools
- **ESLint** - Code linting and quality checks
- **TypeScript ESLint** - TypeScript-specific linting rules
- **Vite Plugin React** - Fast refresh and HMR

### State Management & Data
- **React Context API** - Global authentication state
- **localStorage** - Client-side data persistence
- **React Hooks** - useState, useEffect, useContext for state management

### Code Quality
- **TypeScript** - Static type checking
- **Strict Mode** - Enhanced error checking
- **ESLint Configuration** - Consistent code style

## 🚀 Steps to Run the Project Locally

### Prerequisites
- **Node.js** (version 14.x or higher)
- **npm** (version 6.x or higher) or **yarn**
- Modern web browser (Chrome, Firefox, Safari, or Edge)

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd emp_dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`
   - You should see the login page

5. **Login with demo credentials**
   - **Username:** `admin`
   - **Password:** `admin123`

### Available Scripts

- **`npm run dev`** - Start development server with hot reload
- **`npm run build`** - Build for production (output in `dist/`)
- **`npm run preview`** - Preview production build locally
- **`npm run lint`** - Run ESLint to check code quality

### Build for Production

```bash
npm run build
```

The optimized production files will be generated in the `dist/` directory.

## 🎯 Assumptions & Design Decisions

### Architecture Decisions

1. **Component-Based Architecture**
   - Separated concerns with reusable components
   - Clear folder structure: `components/`, `pages/`, `services/`, `context/`
   - Each component has its own CSS file for maintainability

2. **State Management**
   - Used React Context API for authentication state (lightweight, no external library needed)
   - Local component state with hooks for UI-specific state
   - Centralized employee service for data operations

3. **Type Safety**
   - TypeScript used throughout for type safety
   - Clear interfaces defined in `types/` folder
   - Type-only imports to avoid runtime overhead

### Data Management

4. **localStorage for Persistence**
   - Assumption: No backend API available, so localStorage used for data persistence
   - Data survives page refreshes and browser sessions
   - Easy to replace with API calls in future (centralized in `employeeService.ts`)

5. **Mock Authentication**
   - Simple username/password validation (admin/admin123)
   - Session stored in localStorage
   - In production, would integrate with JWT tokens and backend API

6. **Initial Mock Data**
   - Pre-loaded with 8 sample employees for demonstration
   - Uses placeholder images from pravatar.cc
   - Realistic Indian names and states for context

### UI/UX Decisions

7. **Modern, Clean Interface**
   - Gradient purple theme for professional look
   - Card-based layout for better visual hierarchy
   - Ample white space and proper typography

8. **Form Validation**
   - Client-side validation for better UX
   - Real-time error messages
   - Age validation (18-100 years) for business logic
   - Image file size limit (2MB) for performance

9. **Image Upload Flexibility**
   - Supports both file upload and URL input
   - Live preview before saving
   - Base64 encoding for file uploads (works without server)

10. **Responsive Design**
    - Mobile-first approach
    - Tables scroll horizontally on small screens
    - Touch-friendly buttons and inputs
    - Flexible grid layouts

### Feature Decisions

11. **Combined Search and Filters**
    - All filters work together (AND logic)
    - Real-time filtering without submit button
    - Clear filters button for better UX
    - Case-insensitive search

12. **Print Functionality**
    - Print-optimized CSS that hides unnecessary elements
    - Uses browser's native print dialog
    - Clean table layout for printed output

13. **Delete Confirmation**
    - Browser's confirm dialog used for simplicity
    - In production, would use custom modal for better UX

14. **Route Protection**
    - Protected routes redirect to login if not authenticated
    - Prevents unauthorized access to dashboard
    - Session persists across page refreshes

### Code Quality Decisions

15. **Clean Code Principles**
    - Meaningful variable and function names
    - Single Responsibility Principle for components
    - DRY (Don't Repeat Yourself) - reusable components
    - Clear separation of concerns

16. **Performance Considerations**
    - Vite for fast builds and HMR
    - Minimal dependencies to reduce bundle size
    - Efficient re-renders with proper React hooks usage

### Scalability Considerations

17. **Easy Backend Integration**
    - All data operations centralized in `employeeService.ts`
    - Can easily replace localStorage calls with API calls
    - TypeScript interfaces match typical API response structures

18. **Feature Extensibility**
    - Modular architecture allows easy feature additions
    - Constants file for easy configuration changes
    - Context API can be extended for more global state

### Security Assumptions

19. **Frontend-Only Security**
    - Assumption: This is a demo/frontend-only application
    - In production, authentication should be handled by backend
    - Sensitive operations should require server-side validation
    - XSS protection through React's built-in escaping

### Testing Strategy (Future Enhancement)

20. **Testability**
    - Components designed to be testable
    - Pure functions where possible
    - Would add Jest and React Testing Library in production
    - Would add Cypress for E2E testing

## 📝 Additional Notes

- The application uses Indian states in the dropdown, but can be easily modified for any region
- Profile images use placeholder service (pravatar.cc) for demo purposes
- Employee IDs are auto-generated based on timestamp
- The system maintains referential integrity for all CRUD operations

---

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
