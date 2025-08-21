import 'bootstrap/dist/css/bootstrap.min.css'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap-icons/font/bootstrap-icons.css';



import './index.css'
import App from './App.jsx'
import store from './store/configureStore.jsx';
import { Provider } from 'react-redux';
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <BrowserRouter>
     <App/>
    </BrowserRouter>
  </Provider>

)

import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import './index.css'
import App from './App.jsx'
import store from './store/configureStore.jsx';
import { Provider } from 'react-redux';
createRoot(document.getElementById('root')).render(
  <Provider store={store}>
  <BrowserRouter>
     <App/>
    </BrowserRouter>
  </Provider>

)
