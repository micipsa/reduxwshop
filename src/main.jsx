// Imports de React et ReactDOM
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Styles globaux
import './index.css'
// Composant principal App
import App from './App.jsx';
// CSS de Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
// Provider Redux pour connecter le store à l'application
import {Provider} from "react-redux";
// Import du store Redux
import store from "./JS/Store/store.js";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Fournir le store Redux à toute l'application */}
    <Provider store={store}>
    <App />
    </Provider>
  </StrictMode>,
)
