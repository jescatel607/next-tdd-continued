# Next.js Test-Driven Development Continued

## Project Overview

This project continues my practice of Test-Driven Development (TDD) using Next.js, React, TypeScript, Jest, and React Testing Library. I developed a Todo List application while applying testing principles to verify functionality and improve code reliability.

## Features Implemented

- Add new tasks to the Todo List.
- Display multiple tasks.
- Prevent empty or whitespace-only tasks from being added.
- Mark tasks as completed using checkboxes.
- Display completed tasks with strikethrough text.
- Delete tasks from the list.
- Load tasks asynchronously through a service.
- Display an error message when loading tasks fails.
- Responsive user interface using Tailwind CSS.

## Technologies Used

- Next.js
- React
- TypeScript
- Jest
- React Testing Library
- Tailwind CSS
- ESLint
- Git and GitHub

## Test-Driven Development Practices

Throughout this assignment, I practiced the Red-Green-Refactor approach:

1. Red: Write a test for a feature before implementing it and verify that the test fails.
2. Green: Implement the necessary functionality to make the test pass.
3. Refactor: Improve the code and appearance while ensuring that existing tests continue to pass.

I also practiced mocking external dependencies using Jest. This allowed me to test asynchronous task loading and error handling without relying on an external API.

## Testing Coverage

The project includes tests for the original home page and the Todo List application.

The Todo List tests cover:

- Displaying the Todo List heading.
- Displaying the task input field.
- Displaying the Add Task button.
- Adding new tasks.
- Preventing empty tasks.
- Marking tasks as completed.
- Deleting tasks.
- Loading tasks using a mocked service.
- Handling failed task requests.

## Challenges and Solutions

One challenge I encountered was resolving incorrect file paths between the Todo List page, test files, and task service. I resolved this by reviewing the project structure and correcting the relative imports.

Another challenge was configuring TypeScript to recognize Jest testing functions. I addressed this by updating the TypeScript configuration and resolving the testing type definitions.

I also encountered issues when mocking asynchronous dependencies. I resolved these by keeping the Jest mocks inside the test file and separating the task service from the application component.

Finally, I improved the application's appearance using Tailwind CSS and reran the automated tests to ensure that the styling changes did not break existing functionality.

## Installation and Setup

Install the project dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000/todo` in your browser.

## Running Tests

```bash
npm test
```

## Production Build

```bash
npm run build
```

## Linting

```bash
npm run lint
```

## Final Results

- Test Suites: 2 passed out of 2
- Automated Tests: 12 passed out of 12
- Production Build: Successful
- ESLint: No warnings or errors

## Conclusion

This assignment helped me strengthen my understanding of Test-Driven Development, asynchronous testing, mocking external dependencies, and refactoring React applications. I learned how automated testing provides confidence when implementing new features and modifying existing code.

## Credits

The starter repository was forked from Dave Gray's next-testing-intro project. The Todo List implementation, additional tests, service integration, and styling were developed as part of this assignment.
