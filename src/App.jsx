import React from 'react'
import Calendar from './components/Calendar'
import './App.css'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>📅 ปฏิทินกิจกรรม</h1>
        <p>คลิกที่วันที่เพื่อเพิ่มกิจกรรม และคลิกที่กิจกรรมเพื่อลบ</p>
      </header>
      <main>
        <Calendar />
      </main>
    </div>
  )
}

export default App
