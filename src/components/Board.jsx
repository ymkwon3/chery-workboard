import { useState, useEffect } from 'react'
import { subscribeToColumns, subscribeToCards, addColumn } from '../firebase/firestore'
import Column from './Column'

const DEFAULT_COLUMNS = [
  { title: 'To Do', order: 0 },
  { title: 'In Progress', order: 1 },
  { title: 'Done', order: 2 },
]

export default function Board({ filter }) {
  const [columns, setColumns] = useState([])
  const [cards, setCards] = useState([])
  const [initialized, setInitialized] = useState(false)

  useEffect(() => {
    const unsubColumns = subscribeToColumns((cols) => {
      setColumns(cols)
      if (!initialized && cols.length === 0) {
        DEFAULT_COLUMNS.forEach((col) => addColumn(col.title, col.order))
      }
      setInitialized(true)
    })
    const unsubCards = subscribeToCards(setCards)
    return () => {
      unsubColumns()
      unsubCards()
    }
  }, [])

  function getFilteredCards(columnId) {
    return cards.filter((card) => {
      if (card.columnId !== columnId) return false
      if (filter.assignee && card.assignee !== filter.assignee) return false
      if (filter.priority && card.priority !== filter.priority) return false
      if (filter.keyword) {
        const kw = filter.keyword.toLowerCase()
        return (
          card.title?.toLowerCase().includes(kw) ||
          card.description?.toLowerCase().includes(kw) ||
          card.tags?.some((t) => t.toLowerCase().includes(kw))
        )
      }
      return true
    })
  }

  return (
    <div className="board">
      {columns.map((col) => (
        <Column key={col.id} column={col} cards={getFilteredCards(col.id)} />
      ))}
      <button
        className="add-column-btn"
        onClick={() => addColumn('새 컬럼', columns.length)}
      >
        + 컬럼 추가
      </button>
    </div>
  )
}
