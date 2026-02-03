# AngelByte - Application Routes & URLs Documentation

This document provides a comprehensive list of all available routes and URLs in the AngelByte application, organized by section for easy reference.

---

## 🌐 Base URL Structure

All routes are relative to the base domain. For example:

- Production: `https://yourdomain.com`
- Development: `http://localhost:5173`

---

## 📄 Landing Pages (Public)

These pages are accessible to all visitors without authentication.

| URL                  | Page Name         | Description                                                                |
| -------------------- | ----------------- | -------------------------------------------------------------------------- |
| `/`                  | Home              | Main landing page with hero section, services overview, and call-to-action |
| `/services`          | Services          | Detailed information about available services                              |
| `/pricing`           | Pricing           | Pricing plans and packages                                                 |
| `/about`             | About Us          | Company information, team, and values                                      |
| `/contact`           | Contact           | Contact form and company contact information                               |
| `/book-consultation` | Book Consultation | Consultation booking page with date/time selection                         |

---

## 👤 Client Portal Routes

### Authentication Pages (Unauthenticated)

| URL                      | Page Name      | Description                                 |
| ------------------------ | -------------- | ------------------------------------------- |
| `/client/`               | Login          | Client login page                           |
| `/client/signup`         | Create Account | New client registration page                |
| `/client/reset-password` | Reset Password | Password reset request page                 |
| `/client/email-sent`     | Email Sent     | Confirmation page after sending reset email |

### Dashboard Pages (Authenticated)

All dashboard pages require authentication and are accessible under `/client/dashboard/`.

| URL                          | Page Name         | Description                                                                           |
| ---------------------------- | ----------------- | ------------------------------------------------------------------------------------- |
| `/client/dashboard`          | Overview          | Client dashboard overview with account balance, active projects, and pending invoices |
| `/client/dashboard/projects` | Projects          | View and manage client projects                                                       |
| `/client/dashboard/invoices` | Invoices          | View and manage client invoices                                                       |
| `/client/dashboard/payments` | Payments          | Payment history and payment methods                                                   |
| `/client/dashboard/slack`    | Slack Integration | Slack integration settings and management                                             |
| `/client/dashboard/settings` | Settings          | Account settings and preferences                                                      |

**Note:** The dashboard layout includes:

- Sidebar navigation (responsive on mobile)
- Top navigation bar with wallet balance and user menu
- Main content area

---

## 🔐 Admin Portal Routes

All admin routes require admin authentication and are accessible under `/admin/dashboard/`.

| URL                                | Page Name       | Description                                                                 |
| ---------------------------------- | --------------- | --------------------------------------------------------------------------- |
| `/admin/dashboard`                 | Overview        | Admin dashboard with earnings metrics, project stats, and client statistics |
| `/admin/dashboard/projects`        | Projects        | Admin view of all projects with milestone tracking                          |
| `/admin/dashboard/invoices`        | Invoices        | Admin invoice management and tracking                                       |
| `/admin/dashboard/user-management` | User Management | Manage clients, users, and permissions                                      |

**Note:** The admin dashboard layout includes:

- Sidebar navigation (responsive on mobile)
- Top navigation bar
- Main content area

---

## 📱 Responsive Behavior

### Mobile Devices (< 1024px)

- Sidebar is hidden by default
- Sidebar opens as an overlay when menu button is clicked
- Backdrop appears when sidebar is open
- Sidebar auto-closes when navigating to a new page

### Desktop Devices (≥ 1024px)

- Sidebar is visible by default
- Sidebar can be toggled via menu button
- Sidebar remains open when navigating

---

## 🔄 Route Flow Examples

### Client Journey

1. **Landing** → `/` (Home page)
2. **Registration** → `/client/signup` (Create account)
3. **Login** → `/client/` (Login page)
4. **Dashboard** → `/client/dashboard` (Overview)
5. **Projects** → `/client/dashboard/projects`
6. **Settings** → `/client/dashboard/settings`

### Admin Journey

1. **Login** → Admin login (route to be configured)
2. **Dashboard** → `/admin/dashboard` (Overview)
3. **Projects** → `/admin/dashboard/projects`
4. **User Management** → `/admin/dashboard/user-management`

---

## 🎯 Key Features by Route

### Client Dashboard Features

- **Overview**: Account balance, active projects count, pending invoices
- **Projects**: Project status, progress tracking, due dates
- **Invoices**: Invoice list, payment status, pay now functionality
- **Payments**: Payment history, payment methods, transaction records
- **Wallet**: Top-up balance functionality (accessible via navbar)
- **Settings**: Profile management, preferences, billing information

### Admin Dashboard Features

- **Overview**: Earnings metrics (This Week, This Month, Total Earnings, Today's Profit), Project statistics (Total Projects, Active Clients, Pending Invoices, Completed)
- **Projects**: All projects view, milestone management, project status tracking
- **Invoices**: Invoice management, status updates, payment tracking
- **User Management**: Client management, user permissions, account administration

---

## 📝 Notes

1. **Authentication Required**: All `/client/dashboard/*` and `/admin/dashboard/*` routes require authentication
2. **404 Handling**: Any undefined routes will fall back to the landing page (`/*`)
3. **Base Path**: All client routes are prefixed with `/client/` and admin routes with `/admin/`
4. **Nested Routes**: Dashboard routes are nested under `/dashboard/` for both client and admin portals

---

## 🔗 Quick Reference

### Public Routes

- `/` - Home
- `/services` - Services
- `/pricing` - Pricing
- `/about` - About
- `/contact` - Contact
- `/book-consultation` - Book Consultation

### Client Routes

- `/client/` - Login
- `/client/signup` - Sign Up
- `/client/dashboard` - Dashboard Overview
- `/client/dashboard/projects` - Projects
- `/client/dashboard/invoices` - Invoices
- `/client/dashboard/payments` - Payments
- `/client/dashboard/slack` - Slack
- `/client/dashboard/settings` - Settings

### Admin Routes

- `/admin/dashboard` - Admin Overview
- `/admin/dashboard/projects` - Admin Projects
- `/admin/dashboard/invoices` - Admin Invoices
- `/admin/dashboard/user-management` - User Management

---
