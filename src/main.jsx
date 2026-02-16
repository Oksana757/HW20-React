import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux'; // 1. Импортируем провайдер
import { store } from './store';        // 2. Импортируем само хранилище
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 3. Оборачиваем App в Provider и передаем store */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);