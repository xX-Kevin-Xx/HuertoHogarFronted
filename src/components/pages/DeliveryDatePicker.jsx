import { useState } from 'react';
import './DeliveryDatePicker.css';

const DeliveryDatePicker = ({ onDateSelect, onCancel }) => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // Generar fechas disponibles (próximos 6 días)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 6; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // No entregas domingos
      if (date.getDay() !== 0) {
        dates.push({
          date: date.toLocaleDateString('es-CL'),
          day: date.toLocaleDateString('es-CL', { weekday: 'long' }),
          formatted: date.toLocaleDateString('es-CL', { day: 'numeric', month: 'long' })
        });
      }
    }
    return dates;
  };

  const timeSlots = ['09:00 - 13:00', '13:00 - 17:00', '17:00 - 21:00'];

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setSelectedTime(null); // reinicia hora al cambiar de día
  };

  const handleTimeClick = (slot) => {
    setSelectedTime(slot);
    if (selectedDate) {
      onDateSelect({ date: selectedDate, timeSlot: slot });
    }
  };

  return (
    <div className="delivery-date-picker">
      <div className="picker-header">
        <h2>📅 Selecciona Fecha de Entrega</h2>
        <p>Elige cuándo quieres recibir tu pedido</p>
      </div>

      <div className="dates-container">
        <h3>Fechas Disponibles</h3>
        <div className="dates-grid">
          {getAvailableDates().map((deliveryDate, index) => (
            <div
              key={index}
              className={`date-option ${selectedDate === deliveryDate.date ? 'selected' : ''}`}
              onClick={() => handleDateClick(deliveryDate.date)}
            >
              <div className="date-header">
                <strong>{deliveryDate.formatted}</strong>
                <span className="day">{deliveryDate.day}</span>
              </div>

              {selectedDate === deliveryDate.date && (
                <div className="time-slots">
                  {timeSlots.map((slot, slotIndex) => (
                    <button
                      key={slotIndex}
                      className={`time-slot-btn ${selectedTime === slot ? 'selected' : ''}`}
                      onClick={() => handleTimeClick(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="picker-actions">
        <button onClick={onCancel} className="cancel-btn">
          Cancelar
        </button>
      </div>
    </div>
  );
};

export default DeliveryDatePicker;
