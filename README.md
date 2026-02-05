# Redux Counter Workshop

Start with React + Vite project to learn Redux State Management. This project implements a simple counter application with increment and decrement features, allowing custom step values.

## Features

- **Increment/Decrement**: Basic counter functionality.
- **Custom Step**: Input field to increase or decrease the counter by a specific number.
- **Prevent Negative Values**: The counter logic prevents the value from going below 0.
- **Redux State Management**: Uses Redux for global state management.

## Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

## Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/your-username/reduxwshop.git
    cd reduxwshop
    ```

2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

## Project Structure

- `src/components/Counter.jsx`: The main UI component with the counter and input controls.
- `src/JS/Actions`: Contains Redux action creators (`increment`, `decrement`).
- `src/JS/Reducers`: Contains the reducers to handle state updates.
- `src/JS/Store`: Configures the Redux store.
- `src/JS/ActionType`: Defines action type constants.

## Technologies Used

- [React](https://reactjs.org/)
- [Vite](https://vitejs.dev/)
- [Redux](https://redux.js.org/)
- [React Redux](https://react-redux.js.org/)
- [Bootstrap](https://getbootstrap.com/) (CSS)

## License

This project is open source and available under the [MIT License](LICENSE).
