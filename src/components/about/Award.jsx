import React from 'react'
import './Award.css'
const Award = () => {
  return (
    <div className='award_container d-flex flex-wrap align-items-center justify-content-between'>
    <div className='award_item'>
     <AwardItem year='2020' title=' Best Frontend Developer' 
     text='Contrary to popular belief Lorem Ipsum is not simply random text It has roots in a piece of classical Latin literature from 45 BC making it over 2000 years old'/>
    </div>  
    <div className='award_item'>
     <AwardItem year='2020' title=' Best Frontend Developer' 
     text='Contrary to popular belief Lorem Ipsum is not simply random text It has roots in a piece of classical Latin literature from 45 BC making it over 2000 years old'/>
    </div>  
    <div className='award_item'>
     <AwardItem year='2020' title=' Best Frontend Developer' 
     text='Contrary to popular belief Lorem Ipsum is not simply random text It has roots in a piece of classical Latin literature from 45 BC making it over 2000 years old'/>
    </div>  
    <div className='award_item'>
     <AwardItem year='2020' title=' Best Frontend Developer' 
     text='Contrary to popular belief Lorem Ipsum is not simply random text It has roots in a piece of classical Latin literature from 45 BC making it over 2000 years old'/>
    </div>  
    </div>
  )
}
const AwardItem = ({year, title, text}) => {
  return <div className='single_award'>
        <div className='award_year'>{year}</div>
        <h6 className='award_title'>
             {title} - {" "} 
             <span> {text}</span>
        </h6>
    </div>
}
export default Award