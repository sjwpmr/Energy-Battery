import React from 'react'
import './SummaryCard.css'
import { emotionList, categoryColors } from '../util/constants'
import { formatAmount } from '../util/formatAmount'

const sumAmount = (list) => list.reduce((sum, item) => sum + Number(item.amount), 0)

const SummaryCard = ({ data, budget, onSetBudget }) => {
  const income = sumAmount(data.filter((item) => item.type === 'income'))
  const expenseItems = data.filter((item) => item.type !== 'income')
  const expense = sumAmount(expenseItems)
  const balance = income - expense

  const breakdown = emotionList
    .map((category) => ({
      ...category,
      total: sumAmount(
        expenseItems.filter(
          (item) => String(item.emotionId) === String(category.emotionId)
        )
      )
    }))
    .filter((category) => category.total > 0)

  const usedRate = budget > 0 ? Math.round((expense / budget) * 100) : 0

  return (
    <div className='SummaryCard'>
      <div className="summary-numbers">
        <div className="summary-box">
          <span className="label">수입</span>
          <span className="value income">{formatAmount(income)}</span>
        </div>
        <div className="summary-box">
          <span className="label">지출</span>
          <span className="value expense">{formatAmount(expense)}</span>
        </div>
        <div className="summary-box">
          <span className="label">합계</span>
          <span className={`value ${balance < 0 ? 'expense' : 'income'}`}>
            {balance < 0 ? '-' : ''}{formatAmount(Math.abs(balance))}
          </span>
        </div>
      </div>

      {expense > 0 && (
        <div className="breakdown">
          <div className="breakdown-bar">
            {breakdown.map((category) => (
              <div
                key={category.emotionId}
                style={{
                  width: `${(category.total / expense) * 100}%`,
                  backgroundColor: categoryColors[category.emotionId]
                }}
              />
            ))}
          </div>
          <div className="breakdown-legend">
            {breakdown.map((category) => (
              <span key={category.emotionId} className="legend-item">
                <i style={{ backgroundColor: categoryColors[category.emotionId] }} />
                {category.emotionName} {Math.round((category.total / expense) * 100)}%
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="budget">
        {budget > 0 ? (
          <>
            <div className="budget-head">
              <span>예산 {formatAmount(budget)} 중 {usedRate}% 사용</span>
              <button type="button" onClick={onSetBudget}>예산 수정</button>
            </div>
            <div className="budget-bar">
              <div
                className={`budget-fill ${usedRate >= 80 ? 'warn' : ''}`}
                style={{ width: `${Math.min(usedRate, 100)}%` }}
              />
            </div>
          </>
        ) : (
          <div className="budget-head">
            <span>월 예산을 정해 보세요</span>
            <button type="button" onClick={onSetBudget}>예산 설정</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SummaryCard
