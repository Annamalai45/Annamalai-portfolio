import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

function Footer() {
  return (
    <footer className="bg-dark text-light py-4">
      <Container>
        <Row className="align-items-center">
          <Col lg={6}>
            <p className="mb-0">
              &copy; 2024 John Doe. All rights reserved.
            </p>
          </Col>
          <Col lg={6} className="text-lg-end">
            <div className="social-links">
              <a href="#" className="social-link me-3" aria-label="GitHub">
                <span>GitHub</span>
              </a>
              <a href="#" className="social-link me-3" aria-label="LinkedIn">
                <span>LinkedIn</span>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <span>Twitter</span>
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;