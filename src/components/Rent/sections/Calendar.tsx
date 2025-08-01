import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { eachDayOfInterval, format, isBefore } from 'date-fns';
import css from '../../../style/Rent/calendar.module.css'
const Calendar = () => {
const today = new Date();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  const availableDateRanges = [
    { start: new Date(2025, 6, 12), end: new Date(2025, 7, 24) },
    { start: new Date(2025, 8, 2), end: new Date(2025, 9, 10) },
  ];
  const availableDates = availableDateRanges.flatMap(el =>
    eachDayOfInterval({
  start: isBefore(el.start, today) ? today : el.start,
  end: el.end,
})
  );
  return (
    <section className={css.calendar_section}>
    <DatePicker
      selected={selectedDate}
      onChange={(date: Date | null) => setSelectedDate(date)}
      
      inline
      minDate={today}
      includeDates={availableDates}
      />
      <p className={css.p}>{selectedDate ? format(selectedDate, 'd MMMM yyyy') : 'Дата не выбрана'}</p>
    
      </section>
  );
};

export default Calendar;