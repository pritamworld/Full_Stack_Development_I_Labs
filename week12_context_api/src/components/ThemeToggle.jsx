'use client'
import React from 'react'
import { useTheme } from '../contexts/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div>
      <h2>Theme Toggle</h2>
      <p>Current Theme: {theme}</p>
      <button onClick={toggleTheme} className="theme-btn">
        Switch to {theme === 'light' ? '🌙 Dark' : '☀️ Light'} Mode
      </button>
    </div>
  )
}
