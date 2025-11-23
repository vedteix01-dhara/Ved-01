# SentinelWatch Employee Monitoring Application

SentinelWatch is a comprehensive web application designed for employee monitoring and productivity analysis. Built with Next.js, React, and ShadCN UI, it provides a suite of tools for different user roles to track activity, manage tasks, and optimize workplace performance.

## Table of Contents

1.  [Application Structure](#application-structure)
2.  [User Roles & Features](#user-roles--features)
    -   [Employee Portal](#employee-portal)
    -   [Boss/Manager Portal](#bossmanager-portal)
    -   [Admin Portal](#admin-portal)
    -   [Super Admin Portal](#super-admin-portal)
3.  [Core Functionalities](#core-functionalities)
    -   [Activity Monitoring](#activity-monitoring)
    -   [Task Management](#task-management)
    -   [Team & User Management](#team--user-management)
    -   [AI-Powered Optimization](#ai-powered-optimization)
4.  [Technical Stack](#technical-stack)
5.  [Getting Started](#getting-started)

---

## Application Structure

The project follows a standard Next.js App Router structure. Key directories include:

-   `/src/app/(auth)`: Contains the main application layouts and pages for authenticated users, organized by role (`employee`, `boss`, `admin`, `super-admin`).
-   `/src/app/(public)`: Contains public-facing pages like Login and Signup.
-   `/src/components`: Houses reusable React components, categorized into `ui` (from ShadCN), `shared`, `layout`, `landing`, `auth`, and `admin`.
-   `/src/ai/flows`: Implements server-side AI logic using Genkit for features like the inactivity threshold optimizer.
-   `/src/lib`: Includes utility functions (`utils.ts`) and mock data (`mock-data.ts`, `placeholder-images.json`) that simulate a backend.

## User Roles & Features

The application is designed with a role-based access control system, providing distinct portals for different user levels.

### Employee Portal

The employee portal is focused on transparency and self-management.

-   **Dashboard**: View personal productivity scores, active time, and inactivity alerts.
-   **Screenshots**: Review automatically captured screenshots of their own screen.
-   **Visual Timeline**: See a detailed, time-stamped visualization of their workday, including active, idle, and break periods.
-   **My Team & Tasks**: View team members and manage tasks assigned to them via a dedicated task tracker page.
-   **Profile & Settings**: Manage personal information and notification preferences.

### Boss/Manager Portal

The boss portal provides tools for team oversight and management.

-   **Dashboard**: Get a high-level overview of team statistics, real-time alerts for inactivity, and a gallery of recent employee screenshots.
-   **Activity Monitoring**:
    -   **Activity Timeline**: Review a detailed, chronological log of an employee's screenshots and key events.
    -   **Live View**: See real-time screen previews of all team members in a grid layout.
    -   **Idle Monitor**: Focus specifically on screenshots captured during periods of inactivity.
-   **Team & Task Management**:
    -   **Team List**: View all team members, their status, and add new employees.
    -   **Task Management**: Create, assign, and track the progress of tasks for the team.
-   **Reports & Analytics**: Analyze team productivity, attendance, and application usage through charts and exportable reports.
-   **Notifications**: Receive and filter alerts related to idle time, task updates, and attendance.

### Admin Portal

The admin portal is for organization-wide configuration and user management.

-   **Dashboard**: View high-level statistics about users, departments, and policy compliance.
-   **User & Team Management**: Manage all users, create and organize teams across the organization.
-   **Policy Settings**: Configure global monitoring rules, such as screenshot frequency, data retention, and idle time thresholds.
-   **AI Optimizer**: Use an AI-powered tool to analyze the potential impact of changing the inactivity threshold on company metrics like productivity and employee well-being.

### Super Admin Portal

The super admin portal provides a platform-level overview, suitable for multi-tenant or large-scale deployments.

-   **Dashboard**: Monitor key metrics across all companies and users on the platform, such as total sign-ups and system health.
-   (Future Features): Placeholders for global policy management, audit logs, and role management.

## Core Functionalities

### Activity Monitoring

-   **Idle Cursor Detection**: The system identifies when a user's mouse and keyboard are inactive.
-   **Auto-Screenshots**: If inactivity exceeds a configured threshold (e.g., 10 minutes), a screenshot is automatically captured.
-   **Real-time Status**: UI indicators show whether an employee is `Active`, `Idle`, or `Offline`.
-   **Timeline Visualization**: Workdays are translated into easy-to-read visual timelines and logs.

### Task Management

-   A complete system for creating tasks, assigning them to employees, setting priorities and deadlines, and tracking progress from "Not Started" to "Completed".
-   A detailed task tracker page allows for comments and status updates.

### Team & User Management

-   Admins and bosses have tools to manage their teams, add new users/employees, and assign roles.
-   The structure supports organizing users into departments and teams.

### AI-Powered Optimization

-   The application leverages Genkit to provide intelligent analysis. The **Inactivity Threshold Optimizer** is a prime example, where an admin can simulate policy changes and receive AI-driven predictions on the impact, helping them make data-informed decisions.

## Technical Stack

-   **Framework**: Next.js (App Router)
-   **Language**: TypeScript
-   **UI Library**: React
-   **Component Library**: ShadCN UI
-   **Styling**: Tailwind CSS
-   **Generative AI**: Genkit
-   **Forms**: React Hook Form with Zod for validation
-   **Charts**: Recharts
-   **Linting/Formatting**: ESLint, Prettier (implied by standard Next.js setup)

## Getting Started

This is a Next.js project bootstrapped with `create-next-app`.

To run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result. You can start by exploring the landing page or navigating directly to the `/login` page to access the demo user portals.
