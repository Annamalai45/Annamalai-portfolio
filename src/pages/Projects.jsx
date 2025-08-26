import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal } from 'react-bootstrap';

function Projects() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution built with React and Node.js",
      image: "https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "Node.js", "MongoDB", "Bootstrap"],
      demoUrl: "#",
      codeUrl: "#",
      longDescription: "A comprehensive e-commerce platform featuring user authentication, product catalog, shopping cart, and payment integration. Built with modern technologies and responsive design principles."
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates",
      image: "https://images.pexels.com/photos/3184300/pexels-photo-3184300.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "Firebase", "CSS3", "JavaScript"],
      demoUrl: "#",
      codeUrl: "#",
      longDescription: "A real-time task management application that allows teams to collaborate efficiently. Features include drag-and-drop interface, real-time updates, and user role management."
    },
    {
      id: 3,
      title: "Weather Dashboard",
      description: "A beautiful weather application with location-based forecasts",
      image: "https://images.pexels.com/photos/3184302/pexels-photo-3184302.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "API Integration", "Chart.js", "Bootstrap"],
      demoUrl: "#",
      codeUrl: "#",
      longDescription: "A comprehensive weather dashboard that provides current conditions and forecasts. Features include location detection, interactive charts, and beautiful UI animations."
    },
    {
      id: 4,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media management",
      image: "https://images.pexels.com/photos/3184304/pexels-photo-3184304.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "D3.js", "Node.js", "PostgreSQL"],
      demoUrl: "#",
      codeUrl: "#",
      longDescription: "A powerful analytics dashboard for social media managers. Includes data visualization, automated reporting, and integration with major social platforms."
    },
    {
      id: 5,
      title: "Recipe Finder",
      description: "Discover and save your favorite recipes with this intuitive app",
      image: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "API", "Local Storage", "CSS3"],
      demoUrl: "#",
      codeUrl: "#",
      longDescription: "A recipe discovery application that helps users find, save, and organize their favorite recipes. Features include advanced search, nutritional information, and meal planning."
    },
    {
      id: 6,
      title: "Portfolio Website",
      description: "This responsive portfolio website you're currently viewing",
      image: "https://images.pexels.com/photos/3184308/pexels-photo-3184308.jpeg?auto=compress&cs=tinysrgb&w=400",
      technologies: ["React", "React Router", "Bootstrap", "CSS3"],
      demoUrl: "#",
      codeUrl: "#",
      longDescription: "A modern, responsive portfolio website showcasing projects and skills. Built with React Router for seamless navigation and Bootstrap for responsive design."
    }
  ];

  const handleProjectClick = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProject(null);
  };

  return (
    <div className="projects-page">
      <Container className="py-5">
        <Row className="justify-content-center mb-5">
          <Col lg={8} className="text-center">
            <h1 className="page-title mb-4">My Projects</h1>
            <p className="lead">
              Here are some of the projects I've worked on. Each one represents 
              a unique challenge and learning opportunity.
            </p>
          </Col>
        </Row>

        <Row>
          {projects.map((project) => (
            <Col lg={4} md={6} className="mb-4" key={project.id}>
              <Card className="project-card h-100 shadow-sm">
                <Card.Img 
                  variant="top" 
                  src={project.image} 
                  alt={project.title}
                  className="project-image"
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="project-title">{project.title}</Card.Title>
                  <Card.Text className="project-description flex-grow-1">
                    {project.description}
                  </Card.Text>
                  <div className="project-tech mb-3">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-badge me-1 mb-1">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-buttons mt-auto">
                    <Button 
                      variant="primary" 
                      size="sm" 
                      className="me-2"
                      onClick={() => handleProjectClick(project)}
                    >
                      View Details
                    </Button>
                    <Button 
                      variant="outline-primary" 
                      size="sm"
                      href={project.demoUrl}
                      target="_blank"
                    >
                      Live Demo
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Project Detail Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>{selectedProject?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedProject && (
            <div>
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title}
                className="img-fluid rounded mb-3"
              />
              <p className="mb-3">{selectedProject.longDescription}</p>
              <div className="mb-3">
                <h6>Technologies Used:</h6>
                {selectedProject.technologies.map((tech, index) => (
                  <span key={index} className="tech-badge me-1 mb-1">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <Button 
            variant="primary" 
            href={selectedProject?.demoUrl}
            target="_blank"
          >
            View Live Demo
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default Projects;