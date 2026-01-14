// src/components/HowItWorks.jsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import FadeInSection from './FadeInSection';
import { FaUserPlus, FaPaperPlane, FaChartLine } from 'react-icons/fa';

const HowItWorks = () => {
  const steps = [
    {
      icon: <FaUserPlus size={40} color="#007bff" />,
      title: "Regístrate",
      description: "Crea tu cuenta en pocos segundos y comienza a usar nuestro servicio."
    },
    {
      icon: <FaPaperPlane size={40} color="#ff6f00" />,
      title: "Envía tu solicitud",
      description: "Selecciona el tipo de solicitud y envía tu petición, queja, reclamo o sugerencia."
    },
    {
      icon: <FaChartLine size={40} color="#282c34" />,
      title: "Revisa el estado y respuesta",
      description: "Monitorea el estado de tu solicitud y recibe notificaciones cuando haya una respuesta."
    }
  ];

  return (
    <Container className="my-4">
      <h2 className="text-center mb-3">¿Cómo funciona?</h2>
      <p className="text-center mb-4">Sigue estos 3 sencillos pasos para comenzar.</p>
      <Row className="g-3">
        {steps.map((step, index) => (
          <Col md={4} key={index}>
            <FadeInSection>
              <div className="how-it-works-card">
                <div className="card-inner">
                  <div className="icon-wrapper mb-3">
                    {step.icon}
                  </div>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </div>
              </div>
            </FadeInSection>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default HowItWorks;