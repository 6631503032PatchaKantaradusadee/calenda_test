import React, { useState, useEffect } from 'react';
import './Calendar.css';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [eventTitle, setEventTitle] = useState('');
  const [eventTime, setEventTime] = useState('');

  // ฟังก์ชันสำหรับได้รับวันที่ในเดือน
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // เพิ่มวันที่ว่างในสัปดาห์แรก
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // เพิ่มวันที่ในเดือน
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  // ฟังก์ชันสำหรับไปเดือนก่อนหน้า
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  // ฟังก์ชันสำหรับไปเดือนถัดไป
  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // ฟังก์ชันสำหรับเปิด modal เพิ่ม event
  const openEventModal = (day) => {
    const selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(selectedDate);
    setShowEventModal(true);
  };

  // ฟังก์ชันสำหรับเพิ่ม event
  const addEvent = () => {
    if (eventTitle && selectedDate) {
      const newEvent = {
        id: Date.now(),
        title: eventTitle,
        time: eventTime,
        date: selectedDate.toDateString()
      };
      setEvents([...events, newEvent]);
      setEventTitle('');
      setEventTime('');
      setShowEventModal(false);
    }
  };

  // ฟังก์ชันสำหรับลบ event
  const deleteEvent = (eventId) => {
    setEvents(events.filter(event => event.id !== eventId));
  };

  // ฟังก์ชันสำหรับได้รับ events ของวันที่
  const getEventsForDate = (day) => {
    const dateString = new Date(currentDate.getFullYear(), currentDate.getMonth(), day).toDateString();
    return events.filter(event => event.date === dateString);
  };

  const monthNames = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const dayNames = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];

  const days = getDaysInMonth(currentDate);

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={goToPreviousMonth} className="nav-button">‹</button>
        <h2>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</h2>
        <button onClick={goToNextMonth} className="nav-button">›</button>
      </div>

      <div className="calendar-grid">
        {dayNames.map(day => (
          <div key={day} className="day-header">{day}</div>
        ))}
        
        {days.map((day, index) => (
          <div
            key={index}
            className={`calendar-day ${day ? 'clickable' : 'empty'}`}
            onClick={() => day && openEventModal(day)}
          >
            {day && (
              <>
                <span className="day-number">{day}</span>
                <div className="events-container">
                  {getEventsForDate(day).map(event => (
                    <div
                      key={event.id}
                      className="event-item"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteEvent(event.id);
                      }}
                    >
                      <span className="event-title">{event.title}</span>
                      {event.time && <span className="event-time">{event.time}</span>}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {showEventModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>เพิ่มกิจกรรม - {selectedDate?.toLocaleDateString('th-TH')}</h3>
            <input
              type="text"
              placeholder="ชื่อกิจกรรม"
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              className="event-input"
            />
            <input
              type="time"
              value={eventTime}
              onChange={(e) => setEventTime(e.target.value)}
              className="event-input"
            />
            <div className="modal-buttons">
              <button onClick={addEvent} className="add-button">เพิ่ม</button>
              <button onClick={() => setShowEventModal(false)} className="cancel-button">ยกเลิก</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;