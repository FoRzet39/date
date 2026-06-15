import React from 'react';
import { useNavigate } from 'react-router-dom';
import './SummaryPage.css';

const SummaryPage = ({ answers }) => {
  const navigate = useNavigate();

  const formatDate = (dateTime) => {
    if (!dateTime || !dateTime.day) return 'Не выбрано';
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    const months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
    const date = dateTime.day;
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} в ${dateTime.time}`;
  };

  const resetAll = () => {
    window.location.href = '/';
  };

  if (answers.willGo !== true) {
    return (
      <div className="summary-container">
        <div className="summary-card sad">
          <h2>😔 Очень жаль...</h2>
          <p>Ты не согласилась(ся) на свидание</p>
          <p>Может быть, в следующий раз? 💕</p>
          <button className="reset-btn" onClick={resetAll}>Начать заново</button>
        </div>
      </div>
    );
  }

  return (
    <div className="summary-container">
      <div className="summary-card">
        <h2>🎉 Детали нашего свидания 🎉</h2>
        
        <div className="summary-item">
          <span className="summary-icon">💖</span>
          <div className="summary-content">
            <strong>Ответ:</strong> Да, я иду на свидание!
          </div>
        </div>

        <div className="summary-item">
          <span className="summary-icon">📍</span>
          <div className="summary-content">
            <strong>Место:</strong> {answers.place?.name || 'Не выбрано'} {answers.place?.icon}
            <p className="summary-desc">{answers.place?.description}</p>
          </div>
        </div>

        <div className="summary-item">
          <span className="summary-icon">📅</span>
          <div className="summary-content">
            <strong>Дата и время:</strong> {formatDate(answers.dateTime)}
          </div>
        </div>

        <div className="summary-item">
          <span className="summary-icon">💝</span>
          <div className="summary-content">
            <strong>Пожелания:</strong>
            <p className="wishes-text">{answers.wishes || 'Без пожеланий'}</p>
          </div>
        </div>

        <div className="celebration">
          <p>✨ Жду с нетерпением! Это будет незабываемый вечер! ✨</p>
        </div>

        <button className="reset-btn" onClick={resetAll}>Заполнить заново</button>
      </div>
    </div>
  );
};

export default SummaryPage;
