import React, { useState } from 'react';

const ThermoSublimationStudio = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedThermoType, setSelectedThermoType] = useState('ceramic');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [designText, setDesignText] = useState('');
  const [savedDesigns, setSavedDesigns] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentDesign, setCurrentDesign] = useState(null);

  // Datos de productos
  const thermoTypes = {
    ceramic: { name: 'Cerámica', basePrice: 35000, stock: 15 },
    steel: { name: 'Acero Inoxidable', basePrice: 45000, stock: 20 },
    special: { name: 'Recubrimiento Especial', basePrice: 55000, stock: 10 }
  };

  // Manejadores de eventos
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
        setCurrentDesign({
          ...currentDesign,
          image: event.target.result
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const saveDesign = () => {
    if (currentDesign || uploadedImage || designText) {
      const newDesign = {
        id: Date.now(),
        thermoType: selectedThermoType,
        image: uploadedImage,
        text: designText,
        timestamp: new Date().toISOString()
      };
      setSavedDesigns([...savedDesigns, newDesign]);
      alert('¡Diseño guardado exitosamente!');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="intro-section">
            <h2 className="section-title">Sublimación de Termos</h2>
            <div className="info-cards">
              <div className="info-card">
                <h3>¿Qué es la sublimación?</h3>
                <p>La sublimación es un proceso que permite transferir diseños personalizados a termos mediante calor y presión, creando acabados duraderos y de alta calidad.</p>
              </div>
              <div className="info-card">
                <h3>Beneficios</h3>
                <ul>
                  <li>Diseños 100% personalizados</li>
                  <li>Acabado profesional y duradero</li>
                  <li>Ideal para regalos y promociones</li>
                  <li>Resistente al lavado y uso diario</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case 'design':
        return (
          <div className="design-section">
            <div className="design-controls">
              <select 
                className="thermo-select"
                value={selectedThermoType}
                onChange={(e) => setSelectedThermoType(e.target.value)}
              >
                {Object.entries(thermoTypes).map(([key, { name }]) => (
                  <option key={key} value={key}>{name}</option>
                ))}
              </select>

              <div className="upload-section">
                <label className="upload-label">
                  <span>Subir Imagen</span>
                  <input 
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden-input"
                  />
                </label>
              </div>

              <textarea
                className="text-input"
                placeholder="Agregar texto al diseño..."
                value={designText}
                onChange={(e) => setDesignText(e.target.value)}
              />

              <div className="design-actions">
                <button onClick={saveDesign} className="action-button primary">
                  Guardar Diseño
                </button>
                <button className="action-button secondary">
                  Solicitar Ayuda Profesional
                </button>
              </div>
            </div>

            <div className="design-preview">
              {uploadedImage ? (
                <img 
                  src={uploadedImage}
                  alt="Preview"
                  className="preview-image"
                />
              ) : (
                <div className="preview-placeholder">
                  <p>Vista previa del diseño</p>
                </div>
              )}
              {designText && (
                <div className="preview-text">
                  {designText}
                </div>
              )}
            </div>
          </div>
        );

      case 'gallery':
        return (
          <div className="gallery-section">
            <h2>Galería de Diseños</h2>
            <div className="designs-grid">
              {savedDesigns.map((design) => (
                <div key={design.id} className="design-card">
                  {design.image && (
                    <img 
                      src={design.image}
                      alt={`Diseño ${design.id}`}
                      className="design-image"
                    />
                  )}
                  <div className="design-info">
                    <p>{thermoTypes[design.thermoType].name}</p>
                    <p className="design-date">
                      {new Date(design.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="thermo-studio">
      <style jsx>{`
        .thermo-studio {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }
        .nav-tabs {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        .tab-button {
          padding: 10px 20px;
          border: none;
          background: #f0f0f0;
          cursor: pointer;
          border-radius: 4px;
          transition: all 0.3s ease;
        }
        .tab-button.active {
          background: #007bff;
          color: white;
        }
        .info-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        .info-card {
          padding: 20px;
          border-radius: 8px;
          background: #f8f9fa;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .design-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 30px;
        }
        .design-controls {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .thermo-select, .text-input {
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
        }
        .upload-label {
          display: block;
          padding: 15px;
          text-align: center;
          background: #f8f9fa;
          border: 2px dashed #ddd;
          border-radius: 4px;
          cursor: pointer;
        }
        .hidden-input {
          display: none;
        }
        .design-actions {
          display: flex;
          gap: 10px;
        }
        .action-button {
          padding: 10px 20px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .primary {
          background: #007bff;
          color: white;
        }
        .secondary {
          background: #6c757d;
          color: white;
        }
        .design-preview {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 20px;
          min-height: 400px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }
        .preview-image {
          max-width: 100%;
          max-height: 300px;
          object-fit: contain;
        }
        .preview-placeholder {
          width: 100%;
          height: 300px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f8f9fa;
          border-radius: 4px;
        }
        .designs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
        }
        .design-card {
          border: 1px solid #ddd;
          border-radius: 8px;
          overflow: hidden;
        }
        .design-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }
        .design-info {
          padding: 10px;
          background: #f8f9fa;
        }
        @media (max-width: 768px) {
          .design-section {
            grid-template-columns: 1fr;
          }
          .info-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <header className="header">
        <h1 className="main-title">Taller de Sublimación de Termos</h1>
        <div className="nav-tabs">
          {['home', 'design', 'gallery'].map((tab) => (
            <button
              key={tab}
              className={`tab-button ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </header>

      {renderContent()}

      {isAdmin && (
        <div className="admin-section">
          <p className="admin-notice">Modo Administrador Activado</p>
        </div>
      )}
    </div>
  );
};

export default ThermoSublimationStudio;