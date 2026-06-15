import React from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

const Navigation = ({ currentPath }) => {
  const navItems = [
    { path: '/', label: '1. Вопрос' },
    { path: '/place', label: '2. Место' },
    { path: '/date', label: '3. Дата' },
    { path: '/wishes', label: '4. Пожелания' },
    { path: '/summary', label: '5. Итог' }
  ];

  return (
    <nav className="navigation">
      {navItems.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className={`nav-link ${currentPath === item.path ? 'active' : ''}`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
};

export default Navigation;
