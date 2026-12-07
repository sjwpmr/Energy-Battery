import React, { useEffect, useState } from 'react'
import './Editor.css'
import Button from './Button'
import EmotionItem from './EmotionItem'
import { useNavigate } from 'react-router-dom'
import { emotionList } from '../util/constants'
import { getStringDate } from '../util/getStringDate'
const Editor = ({initData,onSubmit}) => {
  const nav =useNavigate()
  const [input,setInput]=useState({
    createdDate:new Date(),
    emotionId:3,
    content:"",
    amount:"",
    type:'expense'
  })

  useEffect(()=>{
    if(initData){
      setInput({
        amount:"",
        type:'expense',
        ...initData,
        createdDate:new Date(initData.createdDate)
      })
    }
  },[initData])


  const onChangeInput =(e)=>{
    let name=e.target.name;
    let value=e.target.value;

    if(name=='createdDate'){
      value=new Date(value)
    }

    setInput({
      ...input,
      [name]:value
    })
  }

  const onChangeType=(type)=>{
    setInput({
      ...input,
      type,
      emotionId:type=='income'?0:(input.emotionId==0?3:input.emotionId)
    })
  }

  const onSubmitButtonClick=()=>{
    if(Number.isNaN(input.createdDate.getTime())){
      window.alert('날짜를 선택해 주세요.')
      return
    }
    const amount=Number(input.amount)
    if(!amount || amount<0){
      window.alert('금액을 입력해 주세요.')
      return
    }
    onSubmit({...input,amount})
  }

  return (
    <div className='Editor'>
      <section className="date-section">
        <h4>오늘의 날짜</h4>
        <input type="date" 
        value={getStringDate(input.createdDate)}
        name='createdDate' onChange={onChangeInput}/>
      </section>
      <section className="type-section">
        <div className="type-toggle">
          <button type="button"
          className={`type-btn ${input.type=='expense'?'on_expense':''}`}
          onClick={()=>onChangeType('expense')}>지출</button>
          <button type="button"
          className={`type-btn ${input.type=='income'?'on_income':''}`}
          onClick={()=>onChangeType('income')}>수입</button>
        </div>
      </section>
      <section className="amount-section">
        <h4>금액</h4>
        <div className="amount-field">
          <input type="number" inputMode="numeric" min="0"
          name='amount' placeholder="0"
          value={input.amount} onChange={onChangeInput}/>
          <span>원</span>
        </div>
      </section>
      {input.type=='expense' && (
      <section className="emotion-section">
      {emotionList.map((item)=>(
        <EmotionItem 
        key={item.emotionId} {...item}
        isSelected={item.emotionId==input.emotionId}
        onClick={()=>
          onChangeInput({
            target:{
              name:'emotionId',
              value:item.emotionId
            }
          })
        }
        />
      ))}
      </section>
      )}
      <section className="content-section">
        <h4>오늘의 가계부</h4>
        <textarea name='content'
        value={input.content}
        onChange={onChangeInput}
        ></textarea>
      </section>
      <section className="button-section">
        <Button text="취소하기" onClick={()=>nav(-1)}/>
        <Button text="작성완료" type="POSITIVE" onClick={onSubmitButtonClick}/>
      </section>

      </div>
  )
}

export default Editor