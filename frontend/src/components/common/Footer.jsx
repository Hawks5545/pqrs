// src/components/Footer.jsx
import React from 'react';
import { Container, Row, Col, Nav } from 'react-bootstrap';

const Footer = () => {
  return (
    <footer className="bg-dark text-white pt-4 pb-3 mt-5">
      <Container>
        <Row>
          <Col md={4}>
            <h5>Company Logo</h5>
            <p>Descripción breve de la empresa o misión.</p>
          </Col>
          <Col md={2}>
            <h6>Company</h6>
            <Nav className="flex-column">
              <Nav.Link href="#" className="text-white">How It Works</Nav.Link>
              <Nav.Link href="#" className="text-white">Pricing</Nav.Link>
              <Nav.Link href="#" className="text-white">Docs</Nav.Link>
            </Nav>
          </Col>
          <Col md={2}>
            <h6>Resources</h6>
            <Nav className="flex-column">
              <Nav.Link href="#" className="text-white">Blog</Nav.Link>
              <Nav.Link href="#" className="text-white">Help Center</Nav.Link>
              <Nav.Link href="#" className="text-white">Guides</Nav.Link>
            </Nav>
          </Col>
          <Col md={2}>
            <h6>About</h6>
            <Nav className="flex-column">
              <Nav.Link href="#" className="text-white">Terms & Conditions</Nav.Link>
              <Nav.Link href="#" className="text-white">Privacy Policy</Nav.Link>
              <Nav.Link href="#" className="text-white">Contact</Nav.Link>
            </Nav>
          </Col>
          <Col md={2}>
            <h6>Follow Us</h6>
            <div className="d-flex gap-2">
              <a href="https" className="text-white"><i className="bi bi-twitter"></i></a>
              <a href="https" className="text-white"><i className="bi bi-facebook"></i></a>
              <a href="https" className="text-white"><i className="bi bi-instagram"></i></a>
            </div>
          </Col>
        </Row>
        <hr className="my-4" />
        <Row>
          <Col className="text-center">
            <small>Copyright © 2025 Company Name</small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;