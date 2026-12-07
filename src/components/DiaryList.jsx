import React, { useState } from 'react'
import './DiaryList.css'
import DiaryItem from './DiaryItem'
import Button from './Button'
import { useNavigate } from 'react-router-dom'
import { getStringDate } from '../util/getStringDate'
import { formatAmount } from '../util/formatAmount'
const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']

const DiaryList = ({ data }) => {
    const nav = useNavigate()
    const [sortType, setSortType] = useState('latest')

    const onChangeSortType = (e) => {
        setSortType(e.target.value)
    }

    const getSortedData = () => {
        return data.toSorted((a, b) => {
            if (sortType == 'oldest') {
                return Number(a.createdDate) - Number(b.createdDate) || Number(a.id) - Number(b.id)
            } else if (sortType == 'high') {
                return Number(b.amount) - Number(a.amount)
            } else if (sortType == 'low') {
                return Number(a.amount) - Number(b.amount)
            } else {
                return Number(b.createdDate) - Number(a.createdDate) || Number(b.id) - Number(a.id)

            }
        })
    }

    const sortData = getSortedData()
    const isDateSort = sortType == 'latest' || sortType == 'oldest'

    const getGroups = () => {
        const groups = []
        sortData.forEach((item) => {
            const date = new Date(item.createdDate)
            const key = getStringDate(date)
            const last = groups[groups.length - 1]
            if (last && last.key === key) {
                last.items.push(item)
            } else {
                groups.push({ key, date, items: [item] })
            }
        })
        return groups
    }

    return (
        <div className='DiaryList'>
            <div className="menu-bar">
                <select value={sortType} onChange={onChangeSortType}>
                    <option value="latest">최신순</option>
                    <option value="oldest">오래된순</option>
                    <option value="high">금액 큰순</option>
                    <option value="low">금액 작은순</option>
                </select>
                <Button text="새 가계부 쓰기" type="POSITIVE" onClick={() => nav('/new')} />
            </div>
            <div className="list-wrapper">
                {sortData.length === 0 && (
                    <div className="empty">내역이 없어요</div>
                )}
                {isDateSort
                    ? getGroups().map((group) => {
                        const dayExpense = group.items
                            .filter((item) => item.type !== 'income')
                            .reduce((sum, item) => sum + Number(item.amount), 0)
                        return (
                            <div key={group.key} className="day-group">
                                <div className="day-head">
                                    <span>
                                        {group.date.getMonth() + 1}월 {group.date.getDate()}일 ({WEEKDAYS[group.date.getDay()]})
                                    </span>
                                    {dayExpense > 0 && (
                                        <span className="day-total">지출 {formatAmount(dayExpense)}</span>
                                    )}
                                </div>
                                {group.items.map((item) => (
                                    <DiaryItem key={item.id} {...item} />
                                ))}
                            </div>
                        )
                    })
                    : sortData.map((item) => (

                        <DiaryItem key={item.id} {...item} />
                    ))}

            </div>
        </div>
    )
}

export default DiaryList
