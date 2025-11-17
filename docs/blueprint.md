# **App Name**: SentinelWatch

## Core Features:

- Employee Dashboard: Provides an overview of the employee's activity, including an activity summary and recent inactivity logs. Uses UI components such as charts, tables, and cards to visualize the data.
- Boss Dashboard: Provides real-time inactivity alerts, a snapshot gallery of employees' screens, and employee status cards. Displays live updates using WebSocket.
- Admin Dashboard: Displays system metrics, number of users, and activity summaries. Allows navigation to user management, department management, policy settings, logs, and data export pages.
- Super Admin Dashboard: Provides a global view of system statistics (total companies, teams, employees) and system health status.
- User Role Management: Allows assigning roles (Employee, Boss, Admin, Super Admin) to users.
- Inactivity Threshold Adjustment: AI tool which monitors how the inactivity threshold affects various company metrics.
- Activity Timeline: Presents an employee-wise activity timeline, displaying screenshots and activity events over time. Uses charts to show mouse/keyboard activity.

## Style Guidelines:

- Primary color: Deep blue (#1A237E) to convey trust and professionalism.
- Background color: Light gray (#F5F5F5), to avoid distractions.
- Accent color: Bright green (#4CAF50) for positive actions and alerts, indicating activity and availability.
- Font pairing: 'Poppins' (sans-serif) for headlines and 'Inter' (sans-serif) for body text. Note: currently only Google Fonts are supported.
- Use a consistent set of icons from a library like Font Awesome or Material Icons, customized to match the theme.
- Dashboard-style layout with clear sections for each function. Use a grid system for responsiveness and consistency.
- Use subtle transitions and animations to enhance usability, such as loading spinners, hover effects, and modal transitions.