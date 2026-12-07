
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import NotFound from './pages/NotFound'
import Header from './components/Header'
import Button from './components/Button'
import ThemeToggle from './components/ThemeToggle'
import { createContext, useEffect, useReducer, useRef, useState } from 'react'

export const DiaryStateContext = createContext()
export const DiaryDispatchContext = createContext()
export const ThemeContext = createContext()

const mockData = [
  {
    id: 1,
    createdDate: new Date("2026-12-03").getTime(),
    emotionId: 1,
    content: '1번 가계부 내용',
    amount: 12000,
    type: 'expense'
  },
  {
    id: 2,
    createdDate: new Date("2026-12-01").getTime(),
    emotionId: 2,
    content: '2번 가계부 내용',
    amount: 1500,
    type: 'expense'
  },
  {
    id: 3,
    createdDate: new Date("2026-11-07").getTime(),
    emotionId: 3,
    content: '3번 가계부 내용',
    amount: 45000,
    type: 'expense'
  },
  {
    id: 4,
    createdDate: new Date("2026-12-03").getTime(),
    emotionId: 5,
    content: '아메리카노',
    amount: 4500,
    type: 'expense'
  },
  {
    id: 5,
    createdDate: new Date("2026-12-02").getTime(),
    emotionId: 4,
    content: '게임 구독료',
    amount: 9900,
    type: 'expense'
  },
  {
    id: 6,
    createdDate: new Date("2026-12-01").getTime(),
    emotionId: 0,
    content: '12월 용돈',
    amount: 300000,
    type: 'income'
  },
]

const STORAGE_KEY = 'ledger-data'

const normalizeItem = (item) => ({
  ...item,
  createdDate: new Date(item.createdDate).getTime(),
  amount: Number(item.amount) || 0,
  type: item.type || 'expense'
})

const THEME_KEY = 'theme'

const getInitialTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
  } catch (e) {
    return 'light'
  }
}

const getInitialData = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        return parsed.map(normalizeItem)
      }
    }
  } catch (e) {
    return mockData.map(normalizeItem)
  }
  return mockData.map(normalizeItem)
}
const reducer = (state, action) => {
  switch (action.type) {
    case "INIT":
      return action.data
    case "CREATE":
      return [action.data, ...state]
    case "UPDATE":
      return state.map((item) =>
        String(item.id) == String(action.data.id) ?
          action.data : item
      )
    case "DELETE":
      return state.filter(
        (item) => String(item.id) !== String(action.id)
      )
    default: return state
  }
}

function App() {
  const [data, dispatch] = useReducer(reducer, undefined, getInitialData)
  const [theme, setTheme] = useState(getInitialTheme)
  const idRef = useRef(
    data.reduce((max, item) => Math.max(max, Number(item.id)), 0) + 1
  )
  const [isDataLoaded, setIsDataLoaded] = useState(false)
  useEffect(() => {
    dispatch({
      type: "INIT",
      data: getInitialData()
    })
    setIsDataLoaded(true)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch (e) {
      return
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch (e) {
      return
    }
  }, [data])


  const onCreate = (createdDate, emotionId, content, amount, type) => {
    dispatch({
      type: 'CREATE',
      data: {
        id: idRef.current++,
        createdDate,
        emotionId,
        content,
        amount,
        type
      }
    })
  }
  const onUpdate = (id, createdDate, emotionId, content, amount, type) => {
    dispatch({
      type: "UPDATE",
      data: {
        id,
        createdDate,
        emotionId,
        content,
        amount,
        type
      }
    })
  }
  const onDelete = (id) => {
    dispatch({
      type: "DELETE",
      id
    })
  }

  if (!isDataLoaded) {
    return <div>데이터를 불러오는 중입니다.</div>
  }
  return (

    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <ThemeToggle />
      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider value={{onCreate,onUpdate,onDelete}}>

          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/new' element={<New />} />
            <Route path='/edit/:id' element={<Edit />} />
            <Route path='/diary/:id' element={<Diary />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
    </ThemeContext.Provider>

  )
}

export default App