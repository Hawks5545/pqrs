// src/components/common/Header.jsx
import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Header = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top" className="px-4">
      <Container>
        <Navbar.Brand as={Link} to="/">Mi Proyecto</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => scrollToSection('home')}>Inicio</Nav.Link>
            <Nav.Link onClick={() => scrollToSection('informate')}>Informate</Nav.Link>
            <Nav.Link onClick={() => scrollToSection('how-it-works')}>Cómo funciona</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/register">Registrarse</Nav.Link>
            <Nav.Link as={Link} to="/login">Iniciar sesión</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;