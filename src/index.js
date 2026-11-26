import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

// import { Provider } from 'react-redux';
import App from './Activite7/App';
// import store from './TP8R/redux1/store';

import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
    <React.StrictMode>
            <App />
    </React.StrictMode>
);

reportWebVitals();