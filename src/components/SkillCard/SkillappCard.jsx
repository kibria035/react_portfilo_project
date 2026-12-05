import React from 'react'
import  './SkillappCard.css'
export const SkillappCard = ({title, image, isActive, onClick}) => {
  return (
    <div
    className={ `Skills-card ${isActive ? "active" : ""}`}
    onClick={() => onClick()}
    >
        <div className='skill-icon'>
            <img src={image} alt='title' />
        </div>
        <span>{title}</span>
    </div>
  )
}
