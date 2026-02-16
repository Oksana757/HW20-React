import React from 'react';
import UserList from './UserList.jsx'; 
import './App.css'; // Если хочешь добавить стили

function App() {
  return (
    <div className="App">
      {/* Оборачиваем в заголовок для красоты */}
      <header style={{ textAlign: 'center', padding: '20px' }}>
        <h1>Панель управления пользователями</h1>
      </header>
      
      <main>
        {/* Вызываем наш компонент, который подключен к Redux */}
        <UserList />
      </main>
    </div>
  );
}

export default App;