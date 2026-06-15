import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PlacePage.css';

const PlacePage = ({ updateAnswers, savedAnswer }) => {
  const [selectedPlace, setSelectedPlace] = useState(savedAnswer);
  const navigate = useNavigate();

  const places = [
    { id: 'center', name: 'Центр города', icon: '🏛️', description: 'Атмосферные улочки, фонтаны и красивая архитектура' },
    { id: 'park', name: 'Парк', icon: '🌳', description: 'Уютная зеленая зона, идеально для прогулок' },
    { id: 'river', name: 'Набережная', icon: '🌊', description: 'Романтичный вид на реку и закат' },
    { id: 'cafe', name: 'Кофейня', icon: '☕', description: 'Теплое место с вкусным кофе и десертами' }
  ];

  const handleSelect = (place) => {
    setSelectedPlace(place);
    updateAnswers('place', place);
  };

  const handleNext = () => {
    if (selectedPlace) {
      navigate('/date');
    } else {
      alert('Выбери место для нашего свидания ✨');
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  return (
    <div className="place-container">
      <h2 className="place-title">📍 Выбери место для свидания</h2>
      <div className="places-grid">
        {places.map(place => (
          <div
            key={place.id}
            className={`place-card ${selectedPlace?.id === place.id ? 'selected' : ''}`}
            onClick={() => handleSelect(place)}
          >
            <div className="place-icon">{place.icon}</div>
            <h3>{place.name}</h3>
            <p>{place.description}</p>
          </div>
        ))}
      </div>
      <div className="nav-buttons">
        <button className="back-btn" onClick={handleBack}>← Назад</button>
        <button className="next-btn" onClick={handleNext}>Дальше →</button>
      </div>
    </div>
  );
};

export default PlacePage;
