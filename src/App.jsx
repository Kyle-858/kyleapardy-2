import { useState } from 'react'
import './App.css'
import questionsData from './questions.json'

function App() {

  const [questions, setQuestions] = useState(questionsData)
  const [activeQuestion, setActiveQuestion] = useState(null)
  const [showAnswer, setShowAnswer] = useState(false)

  function handleCardClick(categoryName, cardId) {
    const clickedCard = questions[categoryName].find(
      card => card.id === cardId
    )
    if (clickedCard.used) return
    setActiveQuestion({
      ...clickedCard,
    category: categoryName})
    setShowAnswer(false)
    setQuestions(prev => {
      const updated = { ...prev }

      updated[categoryName] = updated[categoryName].map(card =>
        card.id === cardId
          ? { ...card, used: true }
          : card
      )
      return updated
    })
  }
  
  return (
    <>
      <div className="top-logo">KYLEAPARDY 2.0</div>
      <div className="board-background">
        <div className="board">
          <div className="category">
            <h2 className="category-title">Science & History</h2>
            {questions["Science & History"].map(card => (
              <div
                key={card.id}
                className={`category-card ${card.used ? "used" : ""}`}
                onClick={() => handleCardClick("Science & History", card.id)}>
                {card.value}
              </div>
            ))}
          </div>

          <div className="category">
            <h2 className="category-title">80's Classics</h2>
            {questions["80's Classics"].map(card => (
              <div
                key={card.id}
                className={`category-card ${card.used ? "used" : ""}`}
                onClick={() => handleCardClick("80's Classics", card.id)}>
                {card.value}
              </div>
            ))}
          </div>

          <div className="category">
            <h2 className="category-title">Modern Media</h2>
            {questions["Modern Media"].map(card => (
              <div
                key={card.id}
                className={`category-card ${card.used ? "used" : ""}`}
                onClick={() => handleCardClick("Modern Media", card.id)}>
                {card.value}
              </div>
            ))}
          </div>

          <div className="category">
            <h2 className="category-title">Brain Rot</h2>
            {questions["Brain Rot"].map(card => (
              <div
                key={card.id}
                className={`category-card ${card.used ? "used" : ""}`}
                onClick={() => handleCardClick("Brain Rot", card.id)}>
                {card.value}
              </div>
            ))}
          </div>

          <div className="category">
            <h2 className="category-title">Misc.</h2>
            {questions["Misc."].map(card => (
              <div
                key={card.id}
                className={`category-card ${card.used ? "used" : ""}`}
                onClick={() => handleCardClick("Misc.", card.id)}>
                {card.value}
              </div>
            ))}
          </div>
        </div>
        {activeQuestion && (
  <div className="question-modal">
    <div className="question-content">
      <h2 className="question-value">{activeQuestion.category} For {activeQuestion.value}</h2>
      <h2 className="question-text">
        {activeQuestion.question}
      </h2>

      {!showAnswer && (
        <button
          className="answer-btn"
          onClick={() => setShowAnswer(true)}
        >
          Answer?
        </button>
      )}

      {showAnswer && (
        <h3 className="answer-text">
          {activeQuestion.answer}
        </h3>
      )}

      <button
        className="close-btn"
        onClick={() => {
          setActiveQuestion(null)
          setShowAnswer(false)
        }}
      >
        Close
      </button>
    </div>
  </div>
)}


      </div>
    </>
  )
}

export default App

