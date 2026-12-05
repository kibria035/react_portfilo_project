import React from 'react'
import { Container ,Row , Col} from 'react-bootstrap'
import images1 from '../../assets/images/app-1.jpg'
import images2 from '../../assets/images/app-2.jpg'
import images3 from '../../assets/images/app-3.jpg'
import images4 from '../../assets/images/books-2.jpg'
import images5 from '../../assets/images/books-1.jpg'
import images6 from '../../assets/images/branding-1.jpg'
import './PortfolioApp.css'

const portfolioData = [
    {
        imgUrl: images1,
        title: 'Web Design',
        url: '#'

    },
    {
        imgUrl: images2,
        title: 'Web Design',
        url: '#'
    },
    {
        imgUrl: images3,
        title: 'Web Design',
        url: '#'
    },
    {
        imgUrl: images4,
        title: 'Web Design',
        url: '#'

    },
    {
        imgUrl: images5,
        title: 'Web Design',
        url: '#'
    },
    {
        imgUrl: images6,
        title: 'Web Design',
        url: '#'
    },
   
 
  
]
const PortfolioApp = () => {
  return (
    <section id='portfilio'>
        <Container>
            <Row>
            <Col lg={12} className='portfolio_top mb-2'>
                    <h6>Explore my work and give a feedback </h6>
                    <h2>What Services I Provide</h2>
                </Col>
                {
                  portfolioData.map((item, index) => (
                    <Col lg={4} md={6} sm={12} key={index} className='mb-5'>
                    <div className='portfolio_card'>
                      <div className='portfolio_img'>
                          <img src={item.imgUrl} alt='' className='w-100'/>
  
                      </div>
                      <div className='portfolio_content'>
                        <div className='portfolio_top '>
                          <h6>{item.title}</h6>
                          <a href='{item.url}'>View Live</a>
                        </div>
                        <h5> React Landing Page</h5>
                      </div>
                    </div>
                  </Col>
                  ))  
                }
               
            </Row>
        </Container>
    </section>
  )
}

export default PortfolioApp