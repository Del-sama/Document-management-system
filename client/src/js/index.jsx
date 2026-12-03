import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './components/app.component';
import { Provider } from 'react-redux';
import { thunk } from 'redux-thunk';
import { createStore, applyMiddleware } from 'redux';
import rootReducer from './reducers';

require('../scss/main.scss');


const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

const root = createRoot(document.getElementById('react-app'));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
