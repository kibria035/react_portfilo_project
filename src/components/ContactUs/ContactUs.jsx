import React from 'react'
import { Col, Container, Form, Row } from 'react-bootstrap'
import './ContactUs.css'
import FormUs from '../FormUs/FormUs'
const ContactUs = () => {
  return (
    <section>
        <Container>
            <Row>
                <Col lg={12}className='mb-5'>
                    <h2>Get in Touch</h2>
                </Col>
                <Col lg={6} md={6} sm={12}>
                    <div className='contact_info-container d-flex align-items-center gap-5'>
                        <div className='single_info-box w-100 text-center'>
                            <h6>Address</h6>
                            <p>Bangladesh, Asian Country</p>
                        </div>
                        </div>
                        <div className='contact_info-container d-flex align-items-center gap-5'>
                        <div className='single_info-box w-100 text-center'>
                            <h6>Phone</h6>
                            <p>+8801912000000</p>
                        </div>
                    </div>
                    <div className='contact_info-container d-flex align-items-center gap-5'>
                        <div className='single_info-box w-100 text-center'>
                            <h6>Email</h6>
                            <p>admin@gmail.com</p>
                        </div>
                        </div>
                        <div className='contact_info-container d-flex align-items-center gap-5'>
                        <div className='single_info-box w-100 text-center'>
                            <h6>Location</h6>
                            <p>Dhaka Bangladesh</p>
                        </div>
                    </div>
                </Col>
                <Col lg={6} md={6} sm={12}>
                    <FormUs/>
                </Col>
            </Row>
        </Container>
    </section>
  )
}

export default ContactUs