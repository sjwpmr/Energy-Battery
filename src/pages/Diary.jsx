import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Button from '../components/Button'
import Viewer from '../components/Viewer'
import useDiary from '../hooks/useDiary'
import {getStringDate} from '../util/getStringDate'
const Diary = () => {
    const {id} = useParams()
    const nav = useNavigate()
    const curDiaryItem = useDiary(id)

    if(!curDiaryItem){
      return <div>불러오는 중....</div>
    }
    const {createdDate,emotionId,content}= curDiaryItem
    const title = getStringDate(new Date(createdDate))

    return (
    <div>
      <Header 
      leftChild={<Button text={"< 뒤로가기"}  onClick={()=>nav(-1)}/>}
      rightChild={<Button text={"수정하기"}
      type="POSITIVE"
      onClick={()=>nav(`/edit/${id}`)}/>}
      title={title}
      />
    <Viewer emotionId={emotionId} content={content}/>
    </div>
  )
}

export default Diary