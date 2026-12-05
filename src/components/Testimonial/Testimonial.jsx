import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import './Testimonial.css'

const Testimonial = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    swipeToSlide: true,  // ✅ corrected typo from swipeToslide → swipeToSlide
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  }

  // Testimonial items — better to map over an array if this is dynamic later
  const testimonials = [
    {
      message: `Contrary to popular belief, Lorem Ipsum is not simply random text. 
      It has roots in a piece of classical Latin literature from 45 BC.`,
      name: 'Golam Kibria',
      title: 'Deputy Manager'
    },
    // duplicate for demo — ideally fetch from API or props
    {
      message: `Contrary to popular belief, Lorem Ipsum is not simply random text. 
      It has roots in a piece of classical Latin literature from 45 BC.`,
      name: 'Golam Kibria',
      title: 'Deputy Manager'
    },
    {
      message: `Contrary to popular belief, Lorem Ipsum is not simply random text. 
      It has roots in a piece of classical Latin literature from 45 BC.`,
      name: 'Golam Kibria',
      title: 'Deputy Manager'
    },
    {
      message: `Contrary to popular belief, Lorem Ipsum is not simply random text. 
      It has roots in a piece of classical Latin literature from 45 BC.`,
      name: 'Golam Kibria',
      title: 'Deputy Manager'
    },
    {
      message: `Contrary to popular belief, Lorem Ipsum is not simply random text. 
      It has roots in a piece of classical Latin literature from 45 BC.`,
      name: 'Golam Kibria',
      title: 'Deputy Manager'
    }
  ]

  return (
    <section id="testimonials" aria-label="Client Testimonials">
      <Container>
        <Row>
          <Col lg={12} className="mb-5 text-center">
            <h2>What My Clients Say</h2>
          </Col>
          <Col lg={10} className="m-auto">
            <Slider {...settings}>
              {testimonials.map((item, index) => (
                <div key={index}>
                  <div className="single_testimonial">
                    <p>{item.message}</p>
                    <h5>Name: {item.name}</h5>
                    <p>{item.title}</p>
                  </div>
                </div>
              ))}
            </Slider>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Testimonial
