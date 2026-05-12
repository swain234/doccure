"use client";

import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const SearchFilter: React.FC = () => {
  const [date, setDate] = useState<Date | null>(new Date());
  const [selectedGender, setSelectedGender] = useState<string>("");
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);

  const handleDateChange = (date: Date | null) => {
    setDate(date);
  };

  const handleGenderChange = (gender: string) => {
    setSelectedGender(gender === selectedGender ? "" : gender);
  };

  const handleSpecialtyChange = (specialty: string) => {
    setSelectedSpecialties(prev => 
      prev.includes(specialty)
        ? prev.filter(s => s !== specialty)
        : [...prev, specialty]
    );
  };

  const specialties = [
    "Urology",
    "Neurology",
    "Dentist",
    "Orthopedic",
    "Cardiologist",
    "Dermatology"
  ];

  return (
    <div className="card search-filter">
      <div className="card-header">
        <h4 className="card-title mb-0">Search Filter</h4>
      </div>
      <div className="card-body">
        <div className="filter-widget">
          <h4>Select Date</h4>
          <div className="cal-icon">
            <DatePicker
              selected={date}
              onChange={handleDateChange}
              className="form-control datetimepicker"
              dateFormat="dd/MM/yyyy"
              minDate={new Date()}
            />
          </div>
        </div>
        
        <div className="filter-widget">
          <h4>Gender</h4>
          <div>
            <label className="custom_check">
              <input 
                type="checkbox" 
                name="gender_type" 
                checked={selectedGender === 'male'}
                onChange={() => handleGenderChange('male')}
              />
              <span className="checkmark"></span> Male Doctor
            </label>
          </div>
          <div>
            <label className="custom_check">
              <input 
                type="checkbox" 
                name="gender_type"
                checked={selectedGender === 'female'}
                onChange={() => handleGenderChange('female')}
              />
              <span className="checkmark"></span> Female Doctor
            </label>
          </div>
        </div>
        
        <div className="filter-widget">
          <h4>Select Specialist</h4>
          {specialties.map(specialty => (
            <div key={specialty}>
              <label className="custom_check">
                <input 
                  type="checkbox" 
                  name="select_specialist"
                  checked={selectedSpecialties.includes(specialty)}
                  onChange={() => handleSpecialtyChange(specialty)}
                />
                <span className="checkmark"></span> {specialty}
              </label>
            </div>
          ))}
        </div>
        
        <div className="btn-search">
          <button type="button" className="btn btn-block">
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
