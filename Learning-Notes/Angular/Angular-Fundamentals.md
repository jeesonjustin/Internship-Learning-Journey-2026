# Angular Fundamentals – Learning Notes

## Overview

These notes cover the fundamental concepts of Angular learned during Week 14 of my Full Stack Development Internship.

The learning process started with setting up the Angular development environment and understanding TypeScript fundamentals. It then progressed through Angular components, templates, data binding, directives, services, dependency injection, routing, and forms.

The purpose of these notes is to document the concepts, commands, practical exercises, and important takeaways while learning Angular development.

---

## 1. Introduction to Angular

### What is Angular?

Angular is a TypeScript-based frontend framework used to build dynamic and interactive web applications.

It follows a component-based architecture, where an application is divided into smaller, reusable components.

### Key Concepts

- Angular is used for frontend application development.
- It is built around TypeScript.
- It follows a component-based architecture.
- It supports routing, forms, services, and dependency injection.
- It helps organize applications into reusable components and features.

---

## 2. Angular Development Environment Setup

### Prerequisites

The following tools are required to start Angular development:

- Node.js – JavaScript runtime environment.
- npm – Package manager used to install dependencies.
- Angular CLI – Command-line interface for creating and managing Angular projects.
- Visual Studio Code – Code editor.

### Installation and Setup Commands

```bash
# Check Node.js version
node -v

# Check npm version
npm -v

# Install Angular CLI
npm install -g @angular/cli

# Check Angular CLI version
ng version

# Create a new Angular project
ng new angular-learning

# Navigate to the project directory
cd angular-learning

# Start the development server
ng serve
```

After running `ng serve`, the application can be accessed locally through the development server address displayed in the terminal.

### Basic Angular Project Structure

```text
angular-learning/
├── public/
├── src/
│   ├── app/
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

### Important Files

| File | Purpose |
|---|---|
| `main.ts` | Entry point of the Angular application. |
| `app.ts` | Root component of the application. |
| `app.html` | Root component template. |
| `app.css` | Root component styles. |
| `app.routes.ts` | Defines application routes. |
| `app.config.ts` | Contains application-level configuration and providers. |
| `index.html` | Main HTML page containing the root component selector. |
| `angular.json` | Angular workspace configuration. |
| `package.json` | Project dependencies and scripts. |
| `tsconfig.json` | TypeScript compiler configuration. |

---

## 3. TypeScript Fundamentals

TypeScript is a programming language built on JavaScript that adds static typing and other development features.

It helps developers write structured and maintainable code.

### Topics Covered

**Variables and Data Types**
- `string`
- `number`
- `boolean`
- `any`
- Type annotations

**Arrays and Objects**
- Creating and accessing arrays.
- Working with objects.
- Understanding object properties.

**Functions**
- Function declaration.
- Parameters and return types.
- Arrow functions.

**Interfaces and Type Aliases**
- Defining object structures using interfaces.
- Creating custom types using type aliases.
- Understanding union types.

**Classes**
- Creating classes and objects.
- Constructors.
- Properties and methods.
- Access modifiers: `public`, `private`, and `protected`.
- Introduction to inheritance.

### Key Takeaway

TypeScript provides a structured way to write JavaScript code and is the primary language used when developing Angular applications.

---

## 4. Angular Components

Components are the basic building blocks of an Angular application.

Each component manages a specific part of the user interface and contains its own logic, template, and styles.

### Component Structure

An Angular component commonly includes:

- Component decorator (`@Component`).
- Selector.
- Imports.
- Template or template URL.
- Styles or style URL.
- Component class and properties.

### Important Concepts

- Understanding the `@Component` decorator.
- Creating standalone components.
- Understanding component selectors.
- Connecting component logic with HTML templates.
- Reusing components within an application.

### Key Takeaway

Components help divide an Angular application into smaller, reusable, and manageable sections.

---

## 5. Angular Templates

Templates define the HTML structure displayed by an Angular component.

They connect the component's TypeScript logic with the user interface.

### Topics Covered

- Understanding Angular templates.
- Working with inline and external templates.
- Displaying component data.
- Accessing component properties from templates.
- Understanding template expressions.

### Key Takeaway

Angular templates allow developers to display dynamic data and create interactive user interfaces.

---

## 6. Data Binding

Data binding connects the component class with its template.

Angular provides different types of data binding to display data and respond to user interactions.

### Types of Data Binding

| Binding Type | Syntax | Purpose |
|---|---|---|
| Interpolation | `{{ expression }}` | Displays component data in HTML. |
| Property Binding | `[property]="value"` | Binds component values to HTML properties. |
| Event Binding | `(event)="method()"` | Handles user interactions and events. |
| Two-Way Binding | `[(ngModel)]="property"` | Synchronizes data between the component and template. |

### Key Takeaway

Data binding helps maintain communication between the component and its template without manually updating the DOM.

---

## 7. Directives and Control Flow

Directives are used to modify the behavior, appearance, or structure of elements in Angular templates.

### Topics Covered

**Conditional Rendering**
- `@if`
- `@else`

**List Rendering**
- `@for`

**Attribute Directives**
- `ngClass`
- `ngStyle`

### Key Takeaway

Angular directives and control flow help create dynamic templates by displaying content conditionally, rendering lists, and applying styles or CSS classes dynamically.

---

## 8. Services and Dependency Injection

Services are used to organize reusable application logic and share data or functionality between components.

### Important Concepts

- Understanding Angular services.
- Creating reusable services.
- Introduction to the `@Injectable` decorator.
- Understanding `providedIn: 'root'`.
- Understanding Dependency Injection.
- Using `inject()` to access services.
- Sharing functionality between components.

### Key Takeaway

Services help separate application logic from components and improve code reusability and maintainability.

---

## 9. Angular Routing

Angular routing allows users to navigate between different components within an application without reloading the entire page.

### Important Concepts

- Understanding client-side routing.
- Configuring routes in `app.routes.ts`.
- Setting up routing using `provideRouter`.
- Navigating using `RouterLink`.
- Displaying routed components using `RouterOutlet`.

### Key Takeaway

Angular routing helps create applications with multiple views and smooth navigation between different sections.

---

## 10. Angular Forms

Angular provides two main approaches for handling forms:

- Template-Driven Forms
- Reactive Forms

### 10.1 Template-Driven Forms

Template-driven forms manage form logic mainly through the HTML template.

**Topics Covered**

- Importing `FormsModule`.
- Working with `ngModel`.
- Understanding `ngForm`.
- Handling form submission using `ngSubmit`.
- Implementing required field validation.
- Understanding basic form states.

### 10.2 Reactive Forms

Reactive forms manage form controls and validation through the component's TypeScript code.

**Topics Covered**

- Importing `ReactiveFormsModule`.
- Creating forms using `FormControl`.
- Grouping controls using `FormGroup`.
- Implementing validation using `Validators`.
- Accessing form values.
- Handling form submission.
- Displaying submitted form data.

### 10.3 FormBuilder

FormBuilder simplifies the process of creating reactive forms.

**Topics Covered**

- Injecting FormBuilder into a component.
- Creating form groups using FormBuilder.
- Using validators while defining form controls.
- Accessing form values using `getRawValue()`.
- Handling form submission.

### 10.4 Form Validation and States

Important validation concepts:

- Required field validation.
- Email format validation.
- Understanding `valid` and `invalid`.
- Understanding `touched` and `untouched`.
- Understanding `dirty` and `pristine`.
- Using `markAllAsTouched()` to display validation messages.

### Key Takeaway

Angular forms provide structured ways to collect user input, validate information, and handle form submissions.

---

## 11. Practical Learning Application

A basic Angular learning application was developed to practise the concepts covered during the learning phase.

### Application Components

| Component | Purpose |
|---|---|
| Student | Practising Angular components and student-related data. |
| Employee | Practising components and employee-related data. |
| Reactive Form | Understanding reactive form creation and validation. |

### Services

- Student Service
- Employee Service

Separate services were used to practise sharing data and functionality between components.

### Routing

The application included navigation between the following routes:

| Route | Component |
|---|---|
| `/student` | Student |
| `/employee` | Employee |
| `/reactive-form` | Reactive Form |

### Project Structure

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

---

## 12. Important Commands Reference

| Command | Description |
|---|---|
| `node -v` | Checks Node.js version. |
| `npm -v` | Checks npm version. |
| `ng version` | Displays Angular CLI and Angular environment information. |
| `ng new project-name` | Creates a new Angular project. |
| `ng serve` | Starts the Angular development server. |
| `ng generate component component-name` | Generates a new component. |
| `ng generate service service-name` | Generates a new service. |
| `ng generate --help` | Displays Angular generation options. |

---

## 13. Key Learning Outcomes

After completing the Angular Fundamentals learning phase, I gained practical understanding of:

- Angular environment setup and project creation.
- TypeScript programming fundamentals.
- Angular standalone components and templates.
- Different types of data binding.
- Directives and template control flow.
- Services and Dependency Injection.
- Routing and component navigation.
- Template-driven and reactive forms.
- Form validation and submission.
- Building a basic application by combining Angular concepts.

---

## 14. Next Learning Phase

With the completion of Angular Fundamentals, the next phase focuses on applying the concepts through practical internship assignments.

**Upcoming Practical Task: Customer Feedback Form**

The task involves developing an Angular form with the following requirements:

- Customer Name
- Email Address
- Rating (1–5)
- Feedback
- Mandatory field validation.
- Email format validation.
- Submit button.
- Display submitted feedback details below the form.

This practical assignment will help strengthen the understanding of Angular components, reactive forms, validation, and form submission.

---

## Learning Status

| Learning Area | Status |
|---|---|
| Angular Environment Setup | Completed |
| TypeScript Fundamentals | Completed |
| Angular Components | Completed |
| Templates and Data Binding | Completed |
| Directives and Control Flow | Completed |
| Services and Dependency Injection | Completed |
| Angular Routing | Completed |
| Template-Driven Forms | Completed |
| Reactive Forms | Completed |
| Practical Learning Application | Completed |

**Overall Status: Angular Fundamentals – Completed**
