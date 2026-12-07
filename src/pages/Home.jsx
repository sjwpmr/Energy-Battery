import React, { useState ,useContext} from 'react'
import './Home.css'
import Header from './../components/Header'
import Button from './../components/Button'
import DiaryList from '../components/DiaryList'
import SummaryCard from '../components/SummaryCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import {DiaryStateContext} from '../App'
import { getCategory } from '../util/constants'
import useTitle from '../hooks/useTitle'

const BUDGET_KEY = 'ledger-budget'

const getSavedBudget = () => {
  try {
    return Number(localStorage.getItem(BUDGET_KEY)) || 0
  } catch (e) {
    return 0
  }
}

const Home = () => {
  const [pivotDate,setPivotDate]=useState(new Date())
  const [keyword,setKeyword]=useState('')
  const [categoryFilter,setCategoryFilter]=useState('all')
  const [budget,setBudget]=useState(getSavedBudget)
  const data = useContext(DiaryStateContext)

  useTitle('가계부')
  const onIncreamentMonth=()=>{
    setPivotDate(
      new Date(pivotDate.getFullYear(),pivotDate.getMonth()+1)
    )
  }
  const onDecreamentMonth=()=>{
    setPivotDate(
      new Date(pivotDate.getFullYear(),pivotDate.getMonth()-1)
    )
  }

  const getMonthlyData =(pivotDate,data)=>{
    const beginTime=new Date(
      pivotDate.getFullYear(),
      pivotDate.getMonth(),
      1,0,0,0
    )
    const endTime=new Date(
      pivotDate.getFullYear(),
      pivotDate.getMonth()+1,
      0,23,59,59
    )
    return data.filter(
      (item)=>beginTime<=item.createdDate && item.createdDate <= endTime
    )
  }
  const monthlyData= getMonthlyData(pivotDate,data)

  const getFilteredData=(list)=>{
    const word=keyword.trim().toLowerCase()
    return list.filter((item)=>{
      if(categoryFilter!=='all' && String(item.emotionId)!==String(categoryFilter)){
        return false
      }
      if(!word){
        return true
      }
      return (
        String(item.content).toLowerCase().includes(word) ||
        getCategory(item.emotionId).emotionName.includes(word) ||
        String(item.amount).includes(word.replace(/,/g,''))
      )
    })
  }
  const filteredData=getFilteredData(monthlyData)

  const onSetBudget=()=>{
    const input=window.prompt('월 예산을 입력해 주세요 (원)', budget>0?String(budget):'')
    if(input===null){
      return
    }
    const value=Math.max(0,Math.floor(Number(input.replace(/,/g,''))))
    if(Number.isNaN(value)){
      window.alert('숫자만 입력해 주세요.')
      return
    }
    setBudget(value)
    try {
      localStorage.setItem(BUDGET_KEY,String(value))
    } catch (e) {
      return
    }
  }

  return (
    <div>
      <h1 className="app-title">가계부</h1>
      <Header
        leftChild={<Button text="<" onClick={onDecreamentMonth}/>}
        title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth()+1}월`}
        rightChild={<Button text=">" onClick={onIncreamentMonth}/>}
      />

      <SummaryCard data={monthlyData} budget={budget} onSetBudget={onSetBudget}/>
      <SearchBar value={keyword} onChange={setKeyword}/>
      <CategoryFilter value={categoryFilter} onChange={setCategoryFilter}/>
      <DiaryList data={filteredData}/>
    </div>
  )
}

export default Home
