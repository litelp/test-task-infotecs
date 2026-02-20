# Users Table App

## About the Project

This project is a test assignment developed as part of an internship application.

The goal of the project is to build a dynamic users table using React and Fetch API, demonstrating practical skills in working with HTTP requests, state management, component-based architecture, sorting, filtering, pagination, and modal windows.

The application fetches user data from a public API and provides interactive functionality for viewing and managing user information.

### API

User data is fetched from:
https://dummyjson.com/users

Official documentation:
https://dummyjson.com/docs/users

### Notes

- Filtering is applied client-side to the currently loaded page of users.
- Column resizing is not implemented.
- Layout is focused on desktop view.
- Error handling is implemented for HTTP status codes and network failures.

### Technologies Used

- **Vite** — project bundler (dev + build modes)
- **TypeScript** — strongly typed programming language
- **ESLint** — code linting and style checking
- **Prettier** — automatic code formatting
- **Husky + lint-staged** + lint-staged — Git hooks for code quality checks before commits
- **React 18+** (to be integrated in future sprints)
- **Fetch API** — HTTP requests

### Getting Started

1. **Clone the repository**
   `git clone https://github.com/litelp/test-task-infotecs.git`
2. **Install dependencies**
   `npm install`
3. **Start the development server**
   `npm run dev`
4. **Build the project**
   `npm run build`
5. **Preview production build**
   `npm run preview`

### Available Scripts

| **Script**           | **Description**                           |
| -------------------- | ----------------------------------------- |
| `npm run dev`        | Run the development server                |
| `npm run build`      | Build the project for production          |
| `npm run lint`       | Run ESLint to check code style and issues |
| `npm run format:fix` | Format code using Prettier                |
| `npm run prepare`    | Setup Git hooks via Husky                 |
| `npm run preview`    | Run launching a local static server       |
