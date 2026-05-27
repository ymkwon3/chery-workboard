import { useState } from 'react'
import { updateCard, updateColumn } from '../firebase/firestore'
import Card from './Card'
import CardModal from './CardModal'

export default function Column({ column, cards }) {
  const [addingCard, setAddingCard] = useState(false)
  const [editingTitle, setEditingTitle] = useState(false)
  const [titleInput, setTitleInput] = useState(column.title)

  function handleDragOver(e) {
    e.preventDefault()
  }

  async function handleDrop(e) {
    e.preventDefault()
    const cardId = e.dataTransfer.getData('cardId')
    if (!cardId) return

    const update = { columnId: column.id }

    if (column.title === 'Done') {
      const card = cards.find((c) => c.id === cardId)
      if (!card?.dueDate) {
        update.dueDate = new Date().toISOString().slice(0, 10)
      }
    }

    await updateCard(cardId, update)
  }

  async function handleTitleSave() {
    if (titleInput.trim()) {
      await updateColumn(column.id, { title: titleInput.trim() })
    }
    setEditingTitle(false)
  }

  return (
    <div className="column" onDragOver={handleDragOver} onDrop={handleDrop}>
      <div className="column-header">
        {editingTitle ? (
          <input
            className="column-title-input"
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            onBlur={handleTitleSave}
            onKeyDown={(e) => e.key === 'Enter' && handleTitleSave()}
            autoFocus
          />
        ) : (
          <h2 onDoubleClick={() => setEditingTitle(true)}>{column.title}</h2>
        )}
        <span className="card-count">{cards.length}</span>
      </div>

      <div className="column-cards">
        {cards.map((card) => (
          <Card key={card.id} card={card} />
        ))}
      </div>

      <button className="add-card-btn" onClick={() => setAddingCard(true)}>
        + 카드 추가
      </button>

      {addingCard && (
        <CardModal columnId={column.id} onClose={() => setAddingCard(false)} />
      )}
    </div>
  )
}
