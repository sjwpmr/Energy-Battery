import React, { useContext } from 'react'
import './ThemeToggle.css'
import Button from './Button'
import { ThemeContext } from '../App'

const ThemeToggle = () => {
    const { theme, toggleTheme } = useContext(ThemeContext)
    return (
        <div className='ThemeToggle'>
            <Button
                text={theme === 'dark' ? '☀️ 라이트 모드' : '🌙 다크 모드'}
                onClick={toggleTheme}
            />
        </div>
    )
}

export default ThemeToggle
