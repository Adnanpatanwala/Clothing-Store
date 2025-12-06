import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import ProductsContext from './Context/ProductsContext';
import { Provider } from 'react-redux';
import {OrderStore} from "./Store/OrderStore"

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render( 
    <ProductsContext>
    <Provider store={OrderStore}>
    <App />
    </Provider>
    </ProductsContext>
); 

reportWebVitals();
