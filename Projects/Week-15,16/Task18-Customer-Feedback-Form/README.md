# Task18 – Customer Feedback Form (Angular)

## Project Overview

The Customer Feedback Form is an Angular application developed as part of my Full Stack Development Internship. It provides a user-friendly interface for collecting customer feedback through a form with input validation and submission handling.

The application is built using Angular Reactive Forms and follows a component-based architecture. It validates user inputs and displays the submitted feedback details after successful submission.

## Objective

To develop a responsive Customer Feedback Form using Angular that allows users to:

- Enter their personal details.
- Provide an email address.
- Select a rating from 1 to 5.
- Submit their feedback.
- View the submitted feedback details.

## Technologies Used

- Angular
- TypeScript
- HTML5
- CSS3
- Reactive Forms
- FormBuilder
- Angular Dependency Injection

## Features

### 1. Customer Feedback Form

The form contains the following fields:

- **Customer Name** – Accepts the customer's name.
- **Email Address** – Collects the customer's email address.
- **Rating** – Allows customers to select a rating from 1 to 5.
- **Feedback** – Provides a text area for entering feedback.

### 2. Form Validation

Implemented form validation using Angular Reactive Forms and Validators.

| Field | Validation |
|---|---|
| Customer Name | Required, minimum 2 characters |
| Email Address | Required, valid email format |
| Rating | Required, select a rating from 1 to 5 |
| Feedback | Required, minimum 10 characters |

Validation messages are displayed when users interact with invalid fields.

### 3. Form Submission

- Uses Angular's form submission event.
- Checks form validity before processing the submission.
- Marks all fields as touched when the form is invalid.
- Retrieves submitted form data using `getRawValue()`.
- Displays the submitted customer feedback details after successful submission.

### 4. User Interface

- Modern card-based layout.
- Blue-purple gradient background.
- White rounded form container.
- Styled form controls and submit button.
- Separate card for displaying submitted feedback.
- Responsive layout for desktop and mobile screens.

## Angular Concepts Practised

- Standalone Angular Components
- Component-based architecture
- TypeScript
- Reactive Forms
- FormGroup and FormBuilder
- Form Validation using Validators
- Dependency Injection using `inject()`
- Event Binding
- Angular Control Flow using `@if`
- Angular Routing
- Component styling and responsive CSS

## Project Structure

```text
customer-feedback-form/
│
├── src/
│   ├── app/
│   │   ├── customer-feedback/
│   │   │   ├── customer-feedback.ts
│   │   │   ├── customer-feedback.html
│   │   │   ├── customer-feedback.css
│   │   │   └── customer-feedback.spec.ts
│   │   │
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.css
│   │   ├── app.routes.ts
│   │   └── app.config.ts
│   │
│   ├── styles.css
│   ├── index.html
│   └── main.ts
│
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## Application Workflow

1. The user opens the Customer Feedback Form.
2. The user enters their name and email address.
3. The user selects a rating between 1 and 5.
4. The user enters their feedback.
5. Angular validates the entered information.
6. If the form is invalid, validation messages are displayed.
7. Once all fields are valid, the user can submit the form.
8. The submitted feedback details are displayed below the form.

## Running the Application

Clone the repository and navigate to the project directory.

Install the project dependencies:

```bash
npm install
```

Run the Angular development server:

```bash
ng serve
```

Open the application in your browser:

```text
http://localhost:4200
```

Navigate to the feedback page:

```text
http://localhost:4200/feedback
```

## Learning Outcomes

Through this project, I gained practical experience in:

- Building forms using Angular Reactive Forms.
- Managing form controls using FormBuilder.
- Implementing field-level validation.
- Handling form submission and retrieving form values.
- Displaying submitted data dynamically.
- Using Angular routing and standalone components.
- Designing a responsive user interface using CSS.

## Project Status

**Completed**

