# Week 14 – Angular Fundamentals

## Overview

Week 14 marks the beginning of the Angular learning phase of my Full Stack Development Internship.

During this week, I completed a two-day learning plan focused on understanding Angular fundamentals and TypeScript. The learning started with setting up the Angular development environment and creating a new Angular project, followed by exploring the core concepts required to develop frontend applications using Angular.

The practical learning covered TypeScript fundamentals, Angular components, templates, data binding, directives, services, dependency injection, routing, and form handling using both Template-driven Forms and Reactive Forms.

## Learning Objectives

- Understand Angular and its role in frontend development.
- Set up the Angular development environment.
- Learn TypeScript fundamentals required for Angular.
- Understand Angular application structure and components.
- Explore templates and different types of data binding.
- Learn directives and template control flow.
- Understand services and Dependency Injection.
- Implement navigation using Angular Routing.
- Understand Template-driven Forms and Reactive Forms.
- Apply form validation and submission techniques.

## Topics Covered

### 1. Angular Introduction & Environment Setup

- Introduction to Angular and its role in frontend development.
- Understanding Node.js and npm.
- Installing Angular CLI.
- Creating a new Angular project.
- Running the application using `ng serve`.
- Understanding the basic Angular project structure.
- Exploring standalone Angular application architecture.

### 2. TypeScript Fundamentals

- Introduction to TypeScript and its relationship with JavaScript.
- Variables and data types (`string`, `number`, `boolean`).
- Understanding `let`, `const`, and `var`.
- Arrays and objects.
- Functions, parameters, arguments, and return types.
- Arrow functions.
- Interfaces and optional properties.
- Type aliases and union types.
- Classes, objects, and constructors.
- Access modifiers (`public`, `private`, `protected`).
- Inheritance and the use of `this` and `super`.

### 3. Angular Components

- Understanding component-based architecture.
- Creating Angular components using Angular CLI.
- Understanding the `@Component` decorator.
- Exploring component metadata:
  - Selector
  - Imports
  - Template URL
  - Style URL
- Understanding component classes and templates.
- Connecting component properties with HTML templates.

### 4. Angular Templates & Data Binding

- Understanding Angular templates.
- Displaying component data using interpolation.
- Property binding.
- Event binding.
- Two-way data binding using `ngModel`.
- Understanding the role of `FormsModule`.

### 5. Directives & Control Flow

- Understanding Angular directives.
- Conditional rendering using `@if` and `@else`.
- Displaying lists using `@for`.
- Applying dynamic styles using `ngStyle`.
- Applying CSS classes dynamically using `ngClass`.

### 6. Services & Dependency Injection

- Understanding Angular services and their purpose.
- Creating services using Angular CLI.
- Using the `@Injectable` decorator.
- Understanding `providedIn: 'root'`.
- Sharing reusable data and logic through services.
- Understanding Dependency Injection.
- Injecting services into components using `inject()`.

### 7. Angular Routing

- Understanding client-side routing.
- Configuring routes using `app.routes.ts`.
- Registering routes using `provideRouter()`.
- Understanding `RouterLink` and `RouterOutlet`.
- Navigating between different components.
- Testing application routes through browser URLs.

### 8. Template-driven Forms

- Understanding Template-driven Forms.
- Using `FormsModule`.
- Two-way data binding with `ngModel`.
- Understanding `ngForm`.
- Handling form submission using `ngSubmit`.
- Implementing required field and email validation.
- Displaying validation messages.
- Understanding form states:
  - Valid and Invalid
  - Touched and Untouched
  - Dirty and Pristine
  - Submitted

### 9. Reactive Forms

- Understanding Reactive Forms.
- Using `ReactiveFormsModule`.
- Creating individual form controls using `FormControl`.
- Grouping controls using `FormGroup`.
- Implementing validation using Angular Validators.
- Using validators such as:
  - `Validators.required`
  - `Validators.email`
  - `Validators.minLength()`
  - `Validators.maxLength()`
  - `Validators.min()`
  - `Validators.max()`
- Displaying validation messages.
- Understanding `touched`, `dirty`, and `markAllAsTouched()`.

### 10. FormBuilder & Form Submission

- Understanding FormBuilder.
- Creating forms using `FormBuilder.group()`.
- Injecting FormBuilder using Angular Dependency Injection.
- Understanding nullable and non-nullable form controls.
- Handling form submission using `ngSubmit`.
- Checking form validity before submission.
- Retrieving form values using `getRawValue()`.
- Displaying submitted form details in the template.

## Practical Learning

As part of the two-day learning plan, I created and explored an Angular learning project to practise the concepts covered.

The practical exercises included:

- TypeScript practice with variables, arrays, objects, functions, interfaces, and classes.
- Creating Student and Employee components.
- Displaying component data using interpolation and property binding.
- Handling user interactions through event binding.
- Practising two-way data binding.
- Implementing conditional rendering and list rendering.
- Creating Student and Employee services.
- Injecting services into components.
- Configuring routes for Student, Employee, and Reactive Form components.
- Creating Template-driven and Reactive Forms.
- Implementing form validation and displaying submitted details.

## Angular Project Structure

The learning project follows Angular's standalone component architecture.

```text
angular-learning/
├── public/
├── src/
│   ├── app/
│   │   ├── student/
│   │   │   ├── student.ts
│   │   │   ├── student.html
│   │   │   ├── student.css
│   │   │   └── student.spec.ts
│   │   ├── employee/
│   │   │   ├── employee.ts
│   │   │   ├── employee.html
│   │   │   ├── employee.css
│   │   │   └── employee.spec.ts
│   │   ├── reactive-form/
│   │   │   ├── reactive-form.ts
│   │   │   ├── reactive-form.html
│   │   │   ├── reactive-form.css
│   │   │   └── reactive-form.spec.ts
│   │   ├── services/
│   │   │   ├── student.ts
│   │   │   └── employee.ts
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.css
│   │   ├── app.routes.ts
│   │   └── app.config.ts
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
└── tsconfig.json
```

## Commands Practised

```bash
# Check Node.js and npm versions
node -v
npm -v

# Install Angular CLI
npm install -g @angular/cli

# Check Angular CLI version
ng version

# Create Angular project
ng new angular-learning

# Navigate to project
cd angular-learning

# Run Angular application
ng serve

# Generate components
ng generate component student
ng generate component employee

# Generate services
ng generate service services/student
ng generate service services/employee
```

## Technologies & Tools

- Angular
- TypeScript
- Node.js
- npm
- Angular CLI
- HTML
- CSS
- Visual Studio Code

## Key Learning Outcomes

By the end of this week's learning activities, I gained practical understanding of:

- Angular development environment setup and project creation.
- TypeScript programming fundamentals.
- Angular standalone components and application structure.
- Templates, interpolation, and data binding.
- Directives and conditional/list rendering.
- Services and Dependency Injection.
- Angular routing and component navigation.
- Template-driven and Reactive Forms.
- Form validation, FormBuilder, and form submission.

## Next Milestone – Angular Task 1

The next step is to apply the Angular fundamentals learned this week to the first practical internship assignment: **Customer Feedback Form**.

The application will include:

- Customer Name
- Email
- Rating (1–5)
- Feedback
- Mandatory field validation.
- Email format validation.
- Submit functionality.
- Displaying submitted feedback details.

The task will help apply Reactive Forms, FormBuilder, Angular Validators, data binding, and form submission in a practical application.

## Weekly Summary

Week 14 provided a strong foundation in Angular and TypeScript development through a structured two-day learning plan. Starting from environment setup and project structure, I progressed through components, data binding, directives, services, routing, and form handling.

The concepts and practical exercises completed this week will serve as the foundation for developing Angular applications and completing the upcoming internship assignments.

## Status

**Completed**
