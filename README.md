# LMS-AI Platform
### Learning Management System with AI Tutor

A responsive, frontend-based Learning Management System built using React. The platform provides learning tools for students, course management features for instructors, administrative controls, and an AI Tutor demonstration interface.

## Project Overview

LMS-AI is designed to simplify online learning through a single interface where students can explore courses, track learning progress, attempt quizzes, submit assignments, create notes, and view achievements.

Instructors can manage courses and review student assignments. Administrators can manage users and approve courses.

## Features

### 1. Student Module
- Dashboard with learning statistics.
- Browse and search available courses.
- Enroll in courses.
- Track course progress.
- Attempt quizzes and view results.
- Submit assignments.
- Create and manage learning notes.
- Bookmark courses.
- View certificates and achievement badges.
- Read announcements and notifications.

### 2. AI Tutor Module
- Interactive tutor chat interface.
- Study planner demonstration.
- Quiz generation demonstration.
- Topic-based learning suggestions.

Note: AI Tutor responses are simulated on the frontend. No external AI API or backend AI service is connected.

### 3. Instructor Module
- Create and manage courses.
- Edit course information.
- Publish course content.
- View student assignment submissions.
- Review assignments with marks and feedback.

### 4. Admin Module
- View and manage demo users.
- Update user roles.
- Search users.
- Review submitted courses.
- Approve or reject courses.
- View administrative statistics.

### 5. Additional Features
- Responsive interface for desktop, tablet, and mobile.
- Notifications and announcements.
- LocalStorage-based data persistence.
- PDF certificate generation.
- Search and filtering options.

## Technology Stack

- React
- JavaScript
- Vite
- React Router DOM
- Tailwind CSS
- Lucide React
- Browser LocalStorage
- jsPDF

## Getting Started

### Prerequisites
- Node.js
- npm
- A modern web browser

### Installation

Clone the repository:

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

Navigate into the project:

```bash
cd lms-ai-platform
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal.

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Data Storage and Architecture

This project is a frontend-only application.

- Demo data is stored in browser LocalStorage.
- Course enrollment and progress are maintained locally.
- Quiz attempts and assignment submissions are stored locally.
- Notes, bookmarks, and announcements are maintained locally.
- Data is specific to the browser and device being used.

There is no connected backend, server-side database, or real authentication system.

The role selector in the Notifications module is provided for frontend demonstration and testing. It does not provide production-level access control or security.

## Demo Workflow

1. Browse the Course Catalog.
2. Enroll in a course.
3. Open My Learning and update demo progress.
4. Attempt a quiz and view the result.
5. Submit an assignment.
6. Open the Instructor Panel and review the submission.
7. Create a course from the Instructor Panel.
8. Open the Admin Panel and approve the course.
9. Explore AI Tutor, Notes, Bookmarks, Notifications, and Certificates.

## Project Structure

```text
lms-ai-platform/
├── public/
├── src/
│   ├── data/
│   ├── layouts/
│   ├── pages/
│   │   ├── admin-panel/
│   │   ├── assignments/
│   │   ├── ai-tutor/
│   │   ├── certificates/
│   │   ├── course-catalog/
│   │   ├── course-player/
│   │   ├── dashboard/
│   │   ├── instructor/
│   │   ├── notes/
│   │   ├── notifications/
│   │   └── quizzes/
│   ├── routes/
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Current Project Scope

This version focuses on frontend functionality and user interface workflows.

The following are demonstration features rather than production integrations:
- AI-generated learning responses.
- Authentication and role-based authorization.
- Backend database operations.
- Real video streaming and course content delivery.
- Server-side assignment and course management.

## Future Enhancements

- Backend and database integration.
- Secure authentication and authorization.
- Real AI Tutor API integration.
- Video lesson streaming.
- Online assessment and grading services.
- Cloud-based file storage.
- Production deployment and monitoring.

## Author

**Vamsi Naidana**

Frontend Development Project  
Internship Project – LMS-AI Platform
