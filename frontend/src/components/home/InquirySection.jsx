// src/components/InquirySection.jsx
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import inquiryImage from '../../assets/imagenes/Inquiry.png'; 

const InquirySection = () => {
  return (
    <Container fluid className="my-5 px-0">
      <div className="inquiry-container">
        <div className="container-inner">
          <Row className="align-items-center">
            <Col md={6} className="text-center text-md-start">
              <h2>¿Tienes una inquietud? ¡Cuéntanosla!</h2>
              <p>Crea tu cuenta y envíanos tu petición, queja, reclamo o sugerencia.</p>

              {/* Botón que ahora navega a /register */}
              <Button 
                as={Link} 
                to="/register" 
                variant="primary" 
                className="btn-register"
              >
                Registrate
              </Button>

            </Col>

            <Col md={6} className="d-flex justify-content-center">
              <img src={inquiryImage} alt="Inquietud" className="inquiry-image" />
            </Col>
          </Row>
        </div>
      </div>
    </Container>
  );
};

export default InquirySection;
