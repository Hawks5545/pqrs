// src/components/InfoCards.jsx
import React from 'react';
import FadeInSection from './FadeInSection';

const InfoCards = () => {
  const cardsData = [
    {
      title: "¿Qué es una PQRS?",
      content: "Es un mecanismo formal de comunicación que permite a ciudadanos, usuarios, clientes e interesados interactuar con entidades públicas y privadas para solicitar información, presentar quejas, reclamos o sugerencias.",
      icon: "bi-info-circle"
    },
    {
      title: "Tipos de solicitudes",
      content: "- Petición: Solicitud de información o acción.\n- Queja: Manifestación de insatisfacción por un servicio.\n- Reclamo: Exigencia formal por incumplimiento.\n- Sugerencia: Propuesta de mejora.",
      icon: "bi-list-check"
    },
    {
      title: "Plazos de respuesta",
      content: "- Petición / Sugerencia: Máximo 15 días hábiles.\n- Queja / Reclamo: Máximo 15 días hábiles.\n\nSi no recibes respuesta en ese tiempo, se considera NEGADA TÁCITAMENTE.",
      icon: "bi-clock"
    }
  ];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Informate</h2>
      <p className="text-center mb-5">Conoce qué es una PQRS y qué tipos de solicitudes puedes hacer.</p>
      <div className="row g-4">
        {cardsData.map((card, index) => (
          <div className="col-md-4" key={index}>
            <FadeInSection>
              <div
                className="info-card h-100"
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <div className="card-inner">
                  <h5 className="card-title">
                    <i className={card.icon}></i> {card.title}
                  </h5>
                  <p className="card-text" style={{ whiteSpace: 'pre-line' }}>
                    {card.content}
                  </p>
                </div>
              </div>
            </FadeInSection>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InfoCards;