import React from 'react'
import './WorkExperience.css'
 const ExperienceCard = ({ details}) => {
  return (
    
    <div className='work-exprience-card'>
  <h6>{details.title}</h6>
  <div className='work-duration'> {details.date}</div>
  <ul>
    {
      details.responsibilities.map((item) => (
        <li key={item}>{item}</li>
      ))
    }
  </ul>
    </div>
  )
}
export default ExperienceCard;