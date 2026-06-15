import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './QuestionPage.css';

const QuestionPage = ({ updateAnswers, savedAnswer }) => {
  const [answer, setAnswer] = useState(savedAnswer);
  const navigate = useNavigate();

  const handleAnswer = (choice) => {
    setAnswer(choice);
    updateAnswers('willGo', choice);
  };

  const handleNext = () => {
    if (answer !== null) {
      navigate('/place');
    } else {
      alert('Пожалуйста, ответь на вопрос 💖');
    }
  };

  return (
    <div className="page-container">
      <div className="question-card">
        <h1 className="title">💕 Приглашение на свидание 💕</h1>
        <p className="question-text">Ты пойдёшь со мной на свидание?</p>
        
        <div className="buttons-group">
          <button 
            className={`choice-btn yes-btn ${answer === true ? 'selected' : ''}`}
            onClick={() => handleAnswer(true)}
          >
            Да! 💖
          </button>
          <button 
            className={`choice-btn no-btn ${answer === false ? 'selected' : ''}`}
            onClick={() => handleAnswer(false)}
          >
            Нет... 💔
          </button>
        </div>

        {answer === false && (
          <p className="sad-message">Может быть, ты передумаешь? 😊</p>
        )}

        {answer === true && (
          <p className="happy-message">Ура! Я так рад! 🎉</p>
        )}

        <button className="next-btn" onClick={handleNext}>
          Дальше →
        </button>
      </div>
    </div>
  );
};

export default QuestionPage;
