# Task 19 – User List API Integration

An Angular application that fetches user information from an external REST API and displays it in a clean, responsive User Management dashboard.

## Project Overview

This project demonstrates REST API integration using Angular HttpClient, reusable services, TypeScript interfaces and Angular Signals.

The application retrieves user data from the JSONPlaceholder API and displays it in a structured table with real-time search functionality.

## Application Screenshots

### 1. User Management Dashboard

![User Management Dashboard](../../../Assets/Screenshots/Week-17,18/User-List-API/user-management-dashboard.png)

### 2. Search Results

![User Search Results](../../../Assets/Screenshots/Week-17,18/User-List-API/user-search-results.png)

### 3. No Search Results

![No Search Results](../../../Assets/Screenshots/Week-17,18/User-List-API/no-search-results.png)

## Features

- **REST API Integration:** Fetches user data using Angular HttpClient.
- **Reusable Service:** Handles API communication through UserService.
- **TypeScript Interface:** Defines a structured User model.
- **Reactive State Management:** Uses Angular Signals to manage API data.
- **Computed Signals:** Dynamically filters users based on search input.
- **Real-Time Search:** Supports case-insensitive and partial-name matching.
- **User Management Table:** Displays ID, Name, Username, Email, Phone and Website.
- **Responsive UI:** Clean dashboard layout with a styled data table.
- **Total User Count:** Displays the number of retrieved users.

## Technologies Used

- Angular 22
- TypeScript
- RxJS
- Angular HttpClient
- Angular Signals
- HTML5
- CSS3
- Vitest
- Git and GitHub

## API Reference

**JSONPlaceholder – Users API**

Endpoint:

`https://jsonplaceholder.typicode.com/users`

HTTP Method: `GET`

The API returns sample user information, which is displayed in the application.

## Project Structure

```text
src/
└── app/
    ├── components/
    │   └── user-list/
    │       ├── user-list.ts
    │       ├── user-list.html
    │       ├── user-list.css
    │       └── user-list.spec.ts
    ├── models/
    │   └── user.ts
    ├── services/
    │   ├── user.ts
    │   └── user.spec.ts
    ├── app.ts
    ├── app.html
    └── app.config.ts
```

## Getting Started

### Prerequisites

- Node.js and npm
- Angular CLI
- Visual Studio Code (recommended)

### Installation

Clone the repository or navigate to the project directory.

Install the project dependencies:

```bash
npm install
```

### Development Server

Start the Angular development server:

```bash
ng serve
```

Open your browser and navigate to:

`http://localhost:4200/`

The application automatically reloads when source files are modified.

### Building the Project

Run the following command to create a production build:

```bash
ng build
```

The compiled build files are stored in the `dist/` directory.

### Running Unit Tests

Execute the unit tests using Vitest:

```bash
ng test
```

## Testing Results

- Production build completed successfully.
- All 4 automated tests passed.
- API data retrieval verified.
- Search functionality tested.
- Local application execution verified.

## Git and GitHub

The project was developed using a feature branch workflow.

**Branch:** `feature/task19-user-list-api`

**Commit:**

`feat(task19): implement user list API integration`

The completed implementation was pushed to GitHub and merged into the `main` branch through a Pull Request.

## Learning Outcomes

- REST API integration in Angular.
- HttpClient and dependency injection.
- Services and TypeScript interfaces.
- RxJS Observables.
- Angular Signals and computed values.
- Dynamic data filtering and search.
- Component-based application development.
- Git branching, commits and Pull Requests.

## Project Status

**Completed**
