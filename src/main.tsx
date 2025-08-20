import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import 'react-date-range/dist/styles.css'; 
import 'react-date-range/dist/theme/default.css';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'; 
import { BrowserRouter } from 'react-router-dom';

ModuleRegistry.registerModules([AllCommunityModule]);

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
    <BrowserRouter>
    <App />
    </BrowserRouter>
  // </StrictMode>,
)
