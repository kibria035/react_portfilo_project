import React, { useState} from 'react'
import "./SkillappCard.css"
import { SkillData } from '../Utility/SkillData'
import { SkillappCard } from './SkillappCard'
import {SkillCardinfo} from './SkillCardinfo'
import { Container } from 'react-bootstrap'
export const Skills = () => {

const [selectedSkill, setSelecedSkill] = useState(SkillData[0]);
const handleSelectSkill = (data => {
  setSelecedSkill(data);
})
  return (
    
    <section className='skills-container'>
    
    <Container>
    <h5>Technical Proficiency</h5>


<div className='skills-content'>
 <div className='skills'>
 {
  SkillData.map((item) => (
       <SkillappCard
       key={item.title}
      image={item.image}
       title={item.title}
       isActive={selectedSkill.title === item.title}
       onClick={() => {
         handleSelectSkill(item); 
       }}
       />
   ))
 }
 </div>


 <div className='skills-info'>

   <SkillCardinfo
   heading={selectedSkill.title}
   skills={selectedSkill. skills}
   />
 </div>
</div>
    </Container>
    </section>
  )
}
