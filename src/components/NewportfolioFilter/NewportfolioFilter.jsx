import React, { Fragment, useState } from 'react'
import { Container, Row, Col, Button } from 'react-bootstrap'
import { FaLink } from "react-icons/fa6"
import './NewportfolioFil.css'
import Menu from './Menu'

const NewportfolioFilter = () => {
  const [items, setItems] = useState(Menu)

  const filterItem = (categoryItem) => {
    const updatedItems = Menu.filter((curElem) => curElem.category === categoryItem)
    setItems(updatedItems)
  }

  return (
    <Fragment>
      <section className='work section' id='work'>
        <Container>
          <h2 className='section_title'>Recent Works</h2>

          <Row>
            <Col lg={12}>
              <div className='work_filters'>
                <span className='work_item' onClick={() => setItems(Menu)}>Everything</span>
                <span className='work_item' onClick={() => filterItem("Creative")}>Creative</span>
                <span className='work_item' onClick={() => filterItem("Art")}>Art</span>
                <span className='work_item' onClick={() => filterItem("Design")}>Design</span>
                <span className='work_item' onClick={() => filterItem("Branding")}>Branding</span>
              </div>
            </Col>
          </Row>

          <Row>
            {items.map(({ id, image, title, category }) => (
              <Col lg={4} md={6} sm={12} key={id} className='mb-2'>
                <div className='work_card'>
                  <div className='work_thumbnail'>
                    <img src={image} alt={title} className='work_img' />
                    <div className='work_mask'></div>
                  </div>
                  <span className='work_category'>{category}</span>
                  <h3 className='work_title'>{title}</h3>
                  <Button className='work_button'>
                    <FaLink />
                  </Button>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
    </Fragment>
  )
}

export default NewportfolioFilter
