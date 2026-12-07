import React from 'react'
import './Viewer.css'
import { emotionList, getCategory } from '../util/constants'
import { formatAmount } from '../util/formatAmount'
import { getEmotionImage } from '../util/getEmotionImage'
const Viewer = ({ emotionId, content, amount, type }) => {

    const emotionItem = emotionList.find(
        (item) => String(item.emotionId) == String(emotionId)
    ) || getCategory(emotionId)
    return (
        <div className='Viewer'>
            <section className="viewer-img-section">
                <h4>오늘의 가계부</h4>
                <div className={`emotion-img-wrapper img-${emotionId}`}>

                    {emotionId == 0
                        ? <div className="income-icon">💰</div>
                        : <img src={getEmotionImage(emotionId)} alt={emotionItem.emotionName} />}
                <div>
                    {emotionItem.emotionName}
                </div>
                </div>
            </section>
            <section className="amount-section">
                <h4>금액</h4>
                <div className={`amount-wrapper ${type == 'income' ? 'income' : 'expense'}`}>
                    {type == 'income' ? '+' : '-'}{formatAmount(amount)}
                </div>
            </section>
            <section className="content-section">
                <h4>오늘의 가계부</h4>
                <div className="content-wrapper">
                    {content}
                </div>
            </section>
        </div>
    )
}

export default Viewer