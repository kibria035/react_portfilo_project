import React from 'react'
import './Experience.css'
import { Col, Container, Row } from 'react-bootstrap'
import { FaFacebook, FaLinkedinIn, FaPinterest, FaSkype, FaDove } from "react-icons/fa";


const develomentExperienceData = [
    {
        year: '2011 to Present',
        title: 'Deputy Manager',
        name: 'Technomedia Limited',
        dese: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.'
    },
    {
        year: '2008 to 2011',
        title: 'Customer Service Engineer',
        name: 'Microelectronics Limited',
        dese: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.'
    },
    {
        year: '2005 to 2007',
        title: 'Asst. Engineer',
        name: 'Century Telecom',
        dese: 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.'
    },
]

const Experience = () => {
  return (
    
    <section>
        <Container>
            <Row>
                <Col lg={12}>
                    <h2 className='mb-3'> Experience</h2>
                </Col>
                <Col lg={6}  sm={12} className='mb-2'>
                   <div className='sigle_experience-container'>
                    {
                      develomentExperienceData.map((item,index) =>  <div className='sigle_experience'>
                      <span className='experience_icon'><FaFacebook/></span>
                      <h6>{item.year}</h6>
                      <h5>{item.title}</h5>
                      <h6>{item.name}</h6>
                      <p>{item.dese}</p>
                   </div>)  
                    }
                   </div>
                </Col>

                <Col lg={6} sm={12} className='mb-2'>
                   <div className='sigle_experience-container'>
                    {
                      develomentExperienceData.map((item,index) =>  <div className='sigle_experience'>
                      <span className='experience_icon'><FaLinkedinIn/></span>
                      <h6>{item.year}</h6>
                      <h5>{item.title}</h5>
                      <h6>{item.name}</h6>
                      <p>{item.dese}</p>
                   </div>)  
                    }
                   </div>
                </Col>
                
            </Row>
        </Container>
    </section>
  )
}

export default Experience