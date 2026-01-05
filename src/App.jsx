import GameHeader from "./components/GameHeader"
import Card from "./components/Card"
import { useEffect, useState } from "react"

const cardValues = [
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
  "🍎",
  "🍌",
  "🍇",
  "🍊",
  "🍓",
  "🥝",
  "🍑",
  "🍒",
]
console.log(cardValues)

export default function App() {
  const [cards, setCards] = useState([])

  function startGame() {
    // SHUFLE THE CARDS

    const finalCards = cardValues.map((value, index) => (
      {
        id: index,
        value,
        isFlipped: false,
        isMatched: false,
      }
    ))

    setCards(finalCards)
  }

  useEffect(() => {
    startGame()
  }, [])

  function handleCardClick(card) {
    // Don't allow card if card is already clicked and matched

    if (card.isFlipped || card.isMatched) {
      return
    }

    // update the card states
    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return {...c, isFlipped: true}
      } else {
        return c
      }
    })

    setCards(newCards)
  }

  return (
    <div className="app">
      <GameHeader score={3} moves={10} />
      <div className="cards-grid">
        {cards.map((card) => (
          <Card card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  )
}