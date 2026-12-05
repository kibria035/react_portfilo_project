import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Works from './Works';
import './WorkApp.css';

const WorkApp = () => {
  return (
    <section className="work section" id="works" aria-label="Client Feedback">
      <Container>
        <Row>
          <Col lg={12} className="mb-5 text-center">
            <h2>What My Clients Say</h2>
          </Col>
        </Row>

        {/* Render the filters outside of Row to avoid grid issues */}
        <Works />
      </Container>
    </section>
  );
};

export default WorkApp;
