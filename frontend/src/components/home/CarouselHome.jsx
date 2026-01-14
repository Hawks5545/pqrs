// src/components/CarouselHome.jsx
import React from 'react';
import { Carousel } from 'react-bootstrap';

// Imágenes
import img1 from '../../assets/imagenes/Ofrecemos.png';
import img2 from '../../assets/imagenes/NuestroS.png';
import img3 from '../../assets/imagenes/Contactanos.png';

const CarouselHome = () => {
  return (
    <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src={img1}
          alt="Primer slide"
        />
        <Carousel.Caption>
          <h3>Bienvenido a ConectApp</h3>
          <p>Descubre todo lo que ofrecemos.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={img2}
          alt="Segundo slide"
        />
        <Carousel.Caption>
          <h3>Nuestros Servicios</h3>
          <p>Calidad y profesionalismo en cada detalle.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src={img3}
          alt="Tercer slide"
        />
        <Carousel.Caption>
          <h3>Contáctanos</h3>
          <p>Estamos aquí para ayudarte.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
};

export default CarouselHome;
