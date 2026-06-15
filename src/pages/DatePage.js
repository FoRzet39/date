import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DatePage.css';

const DatePage = ({ updateAnswers, savedAnswer }) => {
  const [selectedDay, setSelectedDay] = useState(savedAnswer?.day || null);
  const [selectedTime, setSelectedTime] = useState(savedAnswer?.time || null);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const navigate = useNavigate();

  const getWeekends = () => {
    const weekends = [];
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const dayOfWeek = date.getDay();
      
      if (dayOfWeek === 6 || dayOfWeek === 0) {
        weekends.push(date);
      }
    }
    return weekends;
  };

  const weekends = getWeekends();
  const timeSlots = ['12:00', '14:00', '16:00', '18:00', '20:00', '22:00'];

  const formatDate = (date) => {
    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];
    const months = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
    return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
  };

  const handleDayClick = (day) => {
    setSelectedDay(day);
    setSelectedTime(null);
    setShowTimePicker(true);
  };

  const handleTimeSelect = (time) => {
    setSelectedTime(time);
    updateAnswers('dateTime', { day: selectedDay, time: time });
  };

  const handleNext = () => {
    if (selectedDay && selectedTime) {
      navigate('/wishes');
    } else {
      alert('Выбери день и время свидания 💑');
    }
  };

  const handleBack = () => {
    navigate('/place');
  };

  return (
    <div className="date-container">
      <h2 className="date-title">📅 Выбери день и время</h2>
      <p className="date-subtitle">Доступны только выходные дни ❤️</p>
      
      <div className="days-grid">
        {weekends.map((day, index) => (
          <div
            key={index}
            className={`day-card ${selectedDay?.getTime() === day.getTime() ? 'selected' : ''}`}
            onClick={() => handleDayClick(day)}
          >
            <div className="day-name">{formatDate(day).split(',')[0]}</div>
            <div className="day-date">{formatDate(day).split(',')[1]}</div>
          </div>
        ))}
      </div>

      {showTimePicker && selectedDay && (
        <div className="time-section">
          <h3>Выбери время начала свидания ⏰</h3>
          <div className="time-grid">
            {timeSlots.map(time => (
              <button
                key={time}
                className={`time-btn ${selectedTime === time ? 'selected' : ''}`}
                onClick={() => handleTimeSelect(time)}
              >
                {time}
              </button>
            ))}
          </div>
        </div>
      )}

      {selectedDay && selectedTime && (
        <div className="selected-info">
          ✅ Выбрано: {formatDate(selectedDay)} в {selectedTime}
        </div>
      )}

      <div className="nav-buttons">
        <button className="back-btn" onClick={handleBack}>← Назад</button>
        <button className="next-btn" onClick={handleNext}>Дальше →</button>
      </div>
    </div>
  );
};

export default DatePage;
