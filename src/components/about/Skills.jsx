import React from 'react'
import './Skills.css'

const frontendSkills = [
  { title: 'JavaScript', percentage: '70%' },
  { title: 'React JS', percentage: '80%' },
  { title: 'React Bootstrap', percentage: '85%' },
  { title: 'CSS', percentage: '90%' },
]

const backendSkills = [
  { title: 'Node JS', percentage: '70%' },
  { title: 'PHP', percentage: '70%' },
  { title: 'Express', percentage: '40%' }, // fixed missing % sign in original `width: '40'`
  { title: 'Nest JS', percentage: '40%' },
]

const Skills = () => {
  return (
    <div className="skills_wrapper d-flex gap-5">
      <div className="frontend_skill w-50">
        <h4 className="mb-3">Frontend Skills</h4>
        {frontendSkills.map((item, index) => (
          <SkillItem key={index} title={item.title} percentage={item.percentage} />
        ))}
      </div>
      <div className="backend_skill w-50">
        <h4 className="mb-3">Backend Skills</h4>
        {backendSkills.map((item, index) => (
          <SkillItem key={index} title={item.title} percentage={item.percentage} />
        ))}
      </div>
    </div>
  )
}

const SkillItem = ({ title, percentage }) => {
  return (
    <div className="skill_data mb-3">
      <div className="skill_title d-flex align-items-center justify-content-between">
        <h6>{title}</h6>
        <span>{percentage}</span>
      </div>
      <div className="skill_bar">
        <span className="skill_bar-percentage" style={{ width: percentage }}></span>
      </div>
    </div>
  )
}

export default Skills
