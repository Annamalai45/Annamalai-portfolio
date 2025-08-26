import React from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';

function About() {
  const skills = [
    { name: 'JavaScript', level: 70 },
    { name: 'React', level: 75 },
    { name: 'HTML/CSS', level: 95 },
    { name: 'Node.js', level: 75 },
    { name: 'Bootstrap', level: 80 },
    { name: 'Git', level: 85 }
  ];

  return (
    <div className="about-page">
      <Container className="py-5">
        <Row className="justify-content-center mb-5">
          <Col lg={8} className="text-center">
            <h1 className="page-title mb-4">About Me</h1>
            <p className="lead">
              I'm a passionate Frontend developer with 4 months of experience in <span className="text-primary "> INFRONEX IT sevices  in Coimbatore </span>
              and Fully Completed <span className="text-primary">Full Stack python Development  Course in VYTCDC in Chennai </span>.  
            
            </p>
          </Col>
        </Row>

        <Row className="align-items-center mb-5">
          <Col lg={6}>
            <div className="about-image-container">
              <img 
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Profile" 
                className="img-fluid rounded shadow"
              />
            </div>
          </Col>
          <Col lg={6}>
            <div className="about-content">
              <h3 className="mb-4">My Story</h3>
              <p className="mb-3">
                I started my journey in web development 1.5 years ago, and I've been 
                fascinated by the endless possibilities of creating digital experiences 
                that make a difference.
              </p>
              <p className="mb-3">
                I specialize in modern JavaScript frameworks, particularly React, and 
                I love building responsive, user-friendly applications that perform well 
                across all devices.
              </p>
              <p className="mb-4">
                When I'm not coding, you can find me exploring new technologies, 
                contributing to open source projects, or sharing knowledge with the 
                developer community.
              </p>
            </div>
          </Col>
        </Row>

        <Row>
          <Col lg={8} className="mx-auto">
            <h3 className="text-center mb-4">Skills & Expertise</h3>
            <div className="skills-container">
              {skills.map((skill, index) => (
                <div key={index} className="skill-item mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.level}%</span>
                  </div>
                  <ProgressBar 
                    now={skill.level} 
                    variant="primary"
                    className="skill-bar"
                  />
                </div>
              ))}
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default About;