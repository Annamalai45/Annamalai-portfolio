import React, { useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    // Add animation class after component mounts
    const timer = setTimeout(() => {
      document.querySelector('.hero-content')?.classList.add('animate-in');
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section d-flex align-items-center">
        <Container>
          <Row className="justify-content-center text-center">
            <Col lg={8}>
              <div className="hero-content">
                <h1 className="hero-title mb-4">
                  Hi, I'm <span className="text-primary">Annamalai</span>
                </h1>
                <h2 className="hero-subtitle mb-4">Frontend  Developer</h2>
                <p className="hero-description mb-5">
                  I create beautiful, responsive web applications with modern technologies.
                  Passionate about clean code and user experience.
                </p>
                <div className="hero-buttons">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    className="me-3 mb-2"
                    onClick={() => navigate('/projects')}
                  >
                    View My Work
                  </Button>
                  <Button 
                    variant="outline-light" 
                    size="lg" 
                    className="mb-2"
                    onClick={() => navigate('/contact')}
                  >
                    Get In Touch
                  </Button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        <div className="hero-scroll-indicator">
          <div className="scroll-arrow"></div>
        </div>
      </section>

      {/* Skills Preview Section */}
      <section className="skills-preview py-5 bg-light">
        <Container>
          <Row className="text-center mb-5">
            <Col>
              <h3 className="section-title">Technologies I Work With</h3>
            </Col>
          </Row>
          <Row className="justify-content-center">
            <Col md={2} className="skill-item mb-4">
              <div className="skill-icon">⚛️</div>
              <h5>React</h5>
            </Col>
            <Col md={2} className="skill-item mb-4">
              <div className="skill-icon">🌐</div>
              <h5>JavaScript</h5>
            </Col>
            <Col md={2} className="skill-item mb-4">
              <div className="skill-icon">🎨</div>
              <h5>CSS3</h5>
            </Col>
            <Col md={2} className="skill-item mb-4">
              <div className="skill-icon">🖥️</div>
              <h5>HTML5</h5>
            </Col>
            <Col md={2} className="skill-item mb-4">
              <div className="skill-icon">🚀</div>
              <h5>Node.js</h5>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
}

export default Home;