import { useState } from 'react'
import { updateCard, updateColumn, deleteColumn } from '../firebase/firestore'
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
    if (cardId) {
      await updateCard(cardId, { columnId: column.id })
    }
  }

  async function handleTitleSave() {
    if (titleInput.trim()) {
      await updateColumn(column.id, { title: titleInput.trim() })
    }
    setEditingTitle(false)
  }

  async function handleDeleteColumn() {
    if (confirm(`"${column.title}" 컬럼을 삭제할까요? 카드도 함께 삭제됩니다.`)) {
      await Promise.all(cards.map((c) => import('../firebase/firestore').then(({ deleteCard }) => deleteCard(c.id))))
      await deleteColumn(column.id)
    }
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
        <button className="column-delete" onClick={handleDeleteColumn} title="컬럼 삭제">
          ×
        </button>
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
