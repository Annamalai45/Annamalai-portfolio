import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertVariant, setAlertVariant] = useState('success');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const { name, email, subject, message } = formData;
    
    if (!name.trim()) {
      showAlertMessage('Please enter your name.', 'danger');
      return false;
    }
    
    if (!email.trim()) {
      showAlertMessage('Please enter your email.', 'danger');
      return false;
    }
    
    if (!/\S+@\S+\.\S+/.test(email)) {
      showAlertMessage('Please enter a valid email address.', 'danger');
      return false;
    }
    
    if (!subject.trim()) {
      showAlertMessage('Please enter a subject.', 'danger');
      return false;
    }
    
    if (!message.trim()) {
      showAlertMessage('Please enter a message.', 'danger');
      return false;
    }
    
    return true;
  };

  const showAlertMessage = (message, variant) => {
    setAlertMessage(message);
    setAlertVariant(variant);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Here you would typically send the form data to a server
      console.log('Form submitted:', formData);
      
      showAlertMessage('Thank you for your message! I\'ll get back to you soon.', 'success');
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    }
  };

  return (
    <div className="contact-page">
      <Container className="py-5">
        <Row className="justify-content-center mb-5">
          <Col lg={8} className="text-center">
            <h1 className="page-title mb-4">Get In Touch</h1>
            <p className="lead">
              I'd love to hear from you! Whether you have a project in mind, 
              want to collaborate, or just want to say hello.
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center">
          <Col lg={8}>
            {showAlert && (
              <Alert 
                variant={alertVariant} 
                dismissible 
                onClose={() => setShowAlert(false)}
                className="mb-4"
              >
                {alertMessage}
              </Alert>
            )}

            <Card className="contact-form-card shadow">
              <Card.Body className="p-5">
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Your Name"
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email *</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Subject *</Form.Label>
                    <Form.Control
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="What's this about?"
                      required
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Message *</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={6}
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project or just say hello!"
                      required
                    />
                  </Form.Group>

                  <div className="text-center">
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="lg"
                      className="contact-submit-btn"
                    >
                      Send Message
                    </Button>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        <Row className="mt-5">
          <Col lg={4} className="text-center mb-4">
            <div className="contact-info-item">
              <div className="contact-icon mb-3">📧</div>
              <h5>gmail</h5>
              <p>annaamalai45@gmail.com</p>
            </div>
          </Col>
          <Col lg={4} className="text-center mb-4">
            <div className="contact-info-item">
              <div className="contact-icon mb-3">🌐</div>
              <h5>Website</h5>
              <p>wait a minute......Loading..........</p>
            </div>
          </Col>
          <Col lg={4} className="text-center mb-4">
            <div className="contact-info-item">
              <div className="contact-icon mb-3">📍</div>
              <h5>Location</h5>
              <p>Erode</p>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contact;