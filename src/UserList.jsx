import React from 'react';
import { useSelector } from 'react-redux';

const UserList = () => {
  // Достаем массив пользователей из стейта
  const users = useSelector((state) => state.userList.users);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Список пользователей</h2>
      <ul>
        {/* Отображаем список пользователей через map */}
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: '10px' }}>
            <strong>{user.name}</strong> — {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;