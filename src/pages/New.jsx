import React, { useContext } from 'react'
import Header from '../components/Header'
import Button from '../components/Button'
import Editor from './../components/Editor'
import { useNavigate } from 'react-router-dom'
import { DiaryDispatchContext } from '../App'
import useTitle from '../hooks/useTitle'
const New = () => {
  const nav = useNavigate()
  const {onCreate}= useContext(DiaryDispatchContext)

  useTitle('새 가계부 쓰기')

  const onSubmit=(input)=>{
    onCreate(
      input.createdDate.getTime(),
      input.emotionId,
      input.content,
      input.amount,
      input.type
    )
    nav('/',{replace:true})
  }
  return (
    <div>
      <Header title="새로운 지출 기록 작성" 
        leftChild={<Button 
          onClick={()=>nav(-1)}
          text="< 뒤로가기"/>}
      />
      <Editor onSubmit={onSubmit}/>
    </div >
  )
}

export default New