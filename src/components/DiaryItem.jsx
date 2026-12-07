import React from 'react'
import './DiaryItem.css'
import { getEmotionImage } from './../util/getEmotionImage'
import Button from './Button'
import { getCategory } from '../util/constants'
import { formatAmount } from '../util/formatAmount'
import { useNavigate } from 'react-router-dom'
const DiaryItem = ({ id, emotionId, createdDate, content, amount, type }) => {

    const nav = useNavigate()
    const createdAt = new Date(createdDate)
    const category = getCategory(emotionId)

    return (
        <div className='DiaryItem' >
            <div className={`img-section bg-${emotionId}`}
                onClick={() => nav(`/diary/${id}`)}
            >
                {emotionId == 0
                    ? <span className="income-icon">💰</span>
                    : <img src={getEmotionImage(emotionId)} alt="emotion icon" />}
            </div>
            <div className="info-section"
                onClick={() => nav(`/diary/${id}`)}
            >
                <div className="created-date">{category.emotionName} · {createdAt.getMonth() + 1}.{createdAt.getDate()}</div>
                <div className="content">{content}</div>
            </div>
            <div className="button-section">
                <div className={`amount ${type == 'income' ? 'income' : 'expense'}`}>
                    {type == 'income' ? '+' : '-'}{formatAmount(amount)}
                </div>
                <Button text="수정하기" 
                    onClick={()=>nav(`/edit/${id}`)}
                />
            </div>
        </div>
    )
}

export default DiaryItem