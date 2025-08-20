## Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/tpo-access.git
cd tpo-access
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
```

### 3. Configure environment

- Update the API base URL and other constants in `src/config/contant.ts` or `.env` as needed.

### 4. Run the development server

```bash
npm start
# or
yarn start
```

The app will be available at [http://localhost:5173](http://localhost:5173) (or your configured port).

## Project Structure

```
src/
  components/      # Reusable UI components (Table, Loader, etc.)
  config/          # Axios instance and constants
  context/         # React context for global state
  hooks/           # Custom React hooks
  utils/           # Utility functions
  App.tsx          # Main app component
``# tpo-process
