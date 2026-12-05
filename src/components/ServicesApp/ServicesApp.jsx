import React from 'react'
import { Container ,Row , Col} from 'react-bootstrap'
import './ServicesApp.css'
import { FaFacebook, FaLinkedinIn, FaPinterest, FaSkype, FaDove } from "react-icons/fa";

const servicesData = [
  {
    icon: <FaFacebook />,
    title: 'Web Design',
    desc: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
  },
  {
    icon: <FaLinkedinIn />,
    title: 'Web Developer',
    desc: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
  },
  {
    icon: <FaPinterest />,
    title: 'UI/UX Design',
    desc: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
  },
  {
    icon: <FaSkype />,
    title: 'App Development',
    desc: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
  },
  {
    icon: <FaFacebook />,
    title: 'SEO Optimization',
    desc: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
  },
  {
    icon: <FaDove />,
    title: 'Digital Marketing',
    desc: 'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.',
  },
]
const ServicesApp = () => {
  return (
    <section id='services'>
        
        <Container>
            <Row>
                <Col lg={12} className='services_top mb-5'>
                    <h6>Features</h6>
                    <h2>What Services I Provide</h2>
                </Col>
                {
                    servicesData.map((item, index) => (
                        <Col lg={4} md={6} sm={12} key={index} className='mb-3' >
                        <div className='sigle_service'>
                          <span>
                          {item.icon}
                          </span>
                          <h2>{item.title}</h2>
                          <p>
                          {item.desc}
                          </p>
      
                        </div>
                      </Col>
                    ))
                }
                
            </Row>
        </Container>
    </section>
  )
}

export default ServicesApp