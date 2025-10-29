# Checkout System - Technical Test

This is a technical test by **Michael Fasanya**.

A React-based checkout system application that implements pricing rules with special offers for multiple items.

## Features

- Add items (A, B, C, D) to the basket
- Automatic calculation of subtotals with special pricing rules:
  - **Item A:** 50p each, or 3 for £1.30
  - **Item B:** 30p each, or 2 for 45p
  - **Item C:** 20p each
  - **Item D:** 15p each
- Real-time basket display
- Item subtotals calculation
- Final total calculation
- Reset functionality

## Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd checkout-frontend
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

To start the development server:

```bash
 npm start
```

The application will open in your browser at [http://localhost:3000](http://localhost:3000).

The page will reload automatically when you make changes to the code.

## Testing

The application has been tested and verified to work correctly. Below is a screenshot showing the application in action:

![Checkout System Screenshot](screenshot.png)

The screenshot demonstrates:
- Pricing rules display
- Item input functionality
- Basket display (showing items: A, A, A, C, D, B, B)
- Item subtotals calculation:
  - A × 3: £1.30 (3 for £1.30 deal applied)
  - C × 1: £0.20
  - D × 1: £0.15
  - B × 2: £0.45 (2 for 45p deal applied)

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm test`
Launches the test runner in interactive watch mode

### `npm run build`
Builds the app for production to the `build` folder

## Technology Stack

- React 19.2.0
- Bootstrap 5.3.8
- Create React App
