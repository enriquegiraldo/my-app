import React from 'react';
import { FaHome, FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from 'react-icons/fa';
import './Breadcrumbs.css';

function Breadcrumbs() {

  const breadcrumbItems = [
    { name: 'INICIO', link: 'Tienda.html' },
    { name: 'Tienda', link: 'Tienda.html' },
    { name: 'Productos', link: 'Productos.html' },
    { name: 'Creaciones', link: 'Creaciones.html' },
    { name: 'Anchetas', link: 'anchetas.html' },
    { name: 'Camisetas', link: 'camisetas.html' },
    { name: 'Desayunos', link: 'desayunos.html' },
    { name: 'Gorras', link: 'gorras.html' },
    { name: 'Tecnologías', link: 'tecnologias.html' },
  ];
  

  return (
    <div 
      className="containerBreadcrumb"
      style={{
        backgroundImage: `url('/imagenes/background-image.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="header-section">
        {/* Mueve la navegación de breadcrumbs antes del título */}
        <nav aria-label="breadcrumb" className="my-custom-breadcrumb">
          <ol className="breadcrumb">
            {breadcrumbItems.map((item, index) => (
              <li
                key={index}
                className={`breadcrumb-item ${index === breadcrumbItems.length - 1 ? 'active' : ''}`}
              >
                {index === 0 && <FaHome className="home-icon" />}
                <a href={item.link}>{item.name}</a>
                {index < breadcrumbItems.length - 1 && <span className="separator">/</span>}
              </li>
            ))}
          </ol>
        </nav>

        <div className="logo-container">
          <img
            src="/imagenes/LOGO JM VARIEDAD.png"
            alt="Variedades JM Logo"
            className="logo"
          />
        </div>
        <h1 className="page-title">VARIEDADES JM</h1>
        <div className="social-icons">
          <a href="https://facebook.com/variedadesjm" target="_blank" rel="noopener noreferrer" className="social-icon"><FaFacebook /></a>
          <a href="https://twitter.com/variedadesjm" target="_blank" rel="noopener noreferrer" className="social-icon"><FaTwitter /></a>
          <a href="https://linkedin.com/variedadesjm" target="_blank" rel="noopener noreferrer" className="social-icon"><FaLinkedin /></a>
          <a href="https://instagram.com/variedadesjm" target="_blank" rel="noopener noreferrer" className="social-icon"><FaInstagram /></a>
        </div>
      </div>
    </div>
  );
}

export default Breadcrumbs;