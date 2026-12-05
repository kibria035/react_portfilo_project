import React from 'react';
import './WorkApp.css';
import { Col } from 'react-bootstrap';

const WorkItems = ({ item }) => {
  return (
    <Col lg={4} md={6} sm={12} className="mb-5">
      <div className="portfolio_card">
        <div className="portfolio_img">
          <img src={item.image} alt={item.title} className="w-100" />
        </div>
        <div className="portfolio_content">
          <div className="portfolio_top">
            <h6>{item.title}</h6>
            <a href={item.url} target="_blank" rel="noopener noreferrer">
              View Live
            </a>
          </div>
          <h5>{item.category}</h5>
        </div>
      </div>
    </Col>
  );
};

export default WorkItems;


