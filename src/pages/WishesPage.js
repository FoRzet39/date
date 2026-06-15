import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './WishesPage.css';

const WishesPage = ({ updateAnswers, savedAnswer }) => {
  const [wishes, setWishes] = useState(savedAnswer || '');
  const navigate = useNavigate();

  const suggestions = [
    'Хочу цветы 🌹',
    'Давай купим мороженое 🍦',
    'Сделай сюрприз 🎁',
    'Много фотографий 📸',
    'Романтическая музыка 🎵'
  ];

  const handleWishChange = (e) => {
    const newWishes = e.target.value;
    setWishes(newWishes);
    updateAnswers('wishes', newWishes);
  };

  const addSuggestion = (suggestion) => {
    const newWishes = wishes ? `${wishes}\n${suggestion}` : suggestion;
    setWishes(newWishes);
    updateAnswers('wishes', newWishes);
  };

  const handleNext = () => {
    navigate('/summary');
  };

  const handleBack = () => {
    navigate('/date');
  };

  return (
    <div className="wishes-container">
      <h2 className="wishes-title">💝 Твои пожелания на свидание</h2>
      
      <div className="suggestions-section">
        <p>Идеи для вдохновения:</p>
        <div className="suggestions-buttons">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              className="suggestion-btn"
              onClick={() => addSuggestion(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <textarea
        className="wishes-textarea"
        placeholder="Напиши здесь всё, что ты хочешь, чтобы я учел(а) на нашем свидании... 💕"
        value={wishes}
        onChange={handleWishChange}
        rows="6"
      />

      <div className="nav-buttons">
        <button className="back-btn" onClick={handleBack}>← Назад</button>
        <button className="next-btn" onClick={handleNext}>Посмотреть итог →</button>
      </div>
    </div>
  );
};

export default WishesPage;
