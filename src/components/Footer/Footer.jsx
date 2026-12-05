import React from 'react'
import './Footer.css'
import { FaFacebook, FaYoutube ,  FaArrowCircleUp  } from "react-icons/fa";
import { Container } from 'react-bootstrap'
const Footer = () => {
  return (
    <footer>
        <Container className='text-center Footer_top'>
            <p>Copyright 2024, Developed by Md Golam Kibria. All Right Reserved</p>
        </Container>
        <a href="#" className="back-to-top d-flex align-items-center justify-content-end pb-2"><FaArrowCircleUp  className='bar'/></a>
    </footer>
  )
}

export default Footer