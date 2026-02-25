// components/DatePickerComponent.js
import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css'; // Import the default stylesheet

function DatePickerComponent({ 
  selectedDate, 
  setSelectedDate, 
  placeholderText = "Select a date", 
  className,
  dateFormat = "dd-MM-yyyy",
  minDate,
  required,
  wrapperClassName 
}) {
  return (
    <DatePicker
      selected={selectedDate}
      onChange={(date) => setSelectedDate(date)}
      dateFormat={dateFormat} // "dd-MM-yyyy" // This sets the format
      placeholderText={placeholderText}
      className={className} // Pass the className prop directly to the DatePicker
      minDate={minDate} 
      inputProps={{ required: required }} 
      wrapperClassName={wrapperClassName}
    />
  );
}

export default DatePickerComponent;
