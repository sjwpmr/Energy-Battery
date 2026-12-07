import React from 'react'
import './CategoryFilter.css'
import { emotionList, categoryBg, categoryColors } from '../util/constants'
import { getEmotionImage } from '../util/getEmotionImage'

const CategoryFilter = ({ value, onChange }) => {
  const chips = [
    { id: 'all', name: '전체' },
    { id: 0, name: '수입' },
    ...emotionList.map((item) => ({ id: item.emotionId, name: item.emotionName }))
  ]

  return (
    <div className='CategoryFilter'>
      {chips.map((chip) => {
        const active = String(value) === String(chip.id)
        const style = active && chip.id !== 'all'
          ? { backgroundColor: categoryBg[chip.id], borderColor: categoryColors[chip.id] }
          : undefined
        return (
          <button
            type="button"
            key={chip.id}
            className={`chip ${active ? 'active' : ''} ${chip.id === 'all' ? 'all' : ''}`}
            style={style}
            onClick={() => onChange(chip.id)}
          >
            {chip.id === 0 && <span className="chip-emoji">💰</span>}
            {chip.id !== 'all' && chip.id !== 0 && (
              <img src={getEmotionImage(chip.id)} alt="" />
            )}
            {chip.name}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryFilter
