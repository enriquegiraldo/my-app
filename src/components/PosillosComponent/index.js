import React, { useState } from 'react';

const PosillosComponent = () => {
  const [activeTab, setActiveTab] = useState('design');
  const [selectedMugType, setSelectedMugType] = useState('ceramic');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [designText, setDesignText] = useState('');
  const [savedDesigns, setSavedDesigns] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  
  // Datos de productos simulados
  const mugTypes = {
    ceramic: { name: 'Cerámica', basePrice: 15000 },
    steel: { name: 'Acero Inoxidable', basePrice: 25000 },
    color: { name: 'Color Personalizado', basePrice: 20000 }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveDesign = () => {
    const newDesign = {
      id: Date.now(),
      mugType: selectedMugType,
      image: uploadedImage,
      text: designText,
      timestamp: new Date().toISOString()
    };
    setSavedDesigns([...savedDesigns, newDesign]);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'design':
        return (
          <div className="design-section">
            <h2 className="text-xl font-bold mb-4">Diseña tu Pocillo</h2>
            <div className="design-container">
              <div className="design-controls">
                <select 
                  className="select-input"
                  value={selectedMugType}
                  onChange={(e) => setSelectedMugType(e.target.value)}
                >
                  {Object.entries(mugTypes).map(([key, { name }]) => (
                    <option key={key} value={key}>{name}</option>
                  ))}
                </select>

                <div className="upload-section">
                  <label className="upload-label">
                    <span>Subir Imagen</span>
                    <input 
                      type="file" 
                      className="file-input"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>

                <textarea
                  className="text-input"
                  placeholder="Agregar texto al diseño..."
                  value={designText}
                  onChange={(e) => setDesignText(e.target.value)}
                />

                <div className="button-group">
                  <button 
                    className="primary-button"
                    onClick={saveDesign}
                  >
                    Guardar Diseño
                  </button>
                  <button 
                    className="secondary-button"
                    onClick={() => alert('Solicitud enviada al diseñador')}
                  >
                    Solicitar Revisión Profesional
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
                    Vista previa del diseño
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case 'gallery':
        return (
          <div className="gallery-section">
            <h2 className="text-xl font-bold mb-4">Galería de Diseños</h2>
            <div className="gallery-grid">
              {savedDesigns.map((design) => (
                <div key={design.id} className="gallery-item">
                  {design.image && (
                    <img 
                      src={design.image} 
                      alt={`Diseño ${design.id}`}
                      className="gallery-image"
                    />
                  )}
                  <p className="gallery-text">
                    {mugTypes[design.mugType].name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'prices':
        return (
          <div className="prices-section">
            <h2 className="text-xl font-bold mb-4">Lista de Precios</h2>
            <div className="price-list">
              {Object.entries(mugTypes).map(([key, { name, basePrice }]) => (
                <div key={key} className="price-item">
                  <span className="price-name">{name}</span>
                  <span className="price-value">${basePrice.toLocaleString()}</span>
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
    <div className="mug-studio">
      <style jsx>{`
        .mug-studio {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }
        .tab-navigation {
          display: flex;
          gap: 10px;
          margin-bottom: 20px;
        }
        .tab-button {
          padding: 10px 20px;
          border: none;
          background: #f0f0f0;
          cursor: pointer;
        }
        .tab-button.active {
          background: #007bff;
          color: white;
        }
        .design-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .design-controls {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        .select-input, .text-input {
          padding: 8px;
          border: 1px solid #ddd;
          border-radius: 4px;
        }
        .upload-label {
          display: block;
          padding: 10px;
          border: 2px dashed #ddd;
          border-radius: 4px;
          cursor: pointer;
          text-align: center;
        }
        .file-input {
          display: none;
        }
        .preview-image {
          max-width: 100%;
          max-height: 300px;
          object-fit: contain;
        }
        .preview-placeholder {
          height: 300px;
          background: #f0f0f0;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
        }
        .button-group {
          display: flex;
          gap: 10px;
        }
        .primary-button, .secondary-button {
          padding: 10px 20px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }
        .primary-button {
          background: #007bff;
          color: white;
        }
        .secondary-button {
          background: #6c757d;
          color: white;
        }
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 20px;
        }
        .gallery-item {
          border: 1px solid #ddd;
          border-radius: 4px;
          padding: 10px;
        }
        .gallery-image {
          width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 4px;
        }
        .price-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .price-item {
          display: flex;
          justify-content: space-between;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
        }
      `}</style>

      <header className="header">
        <h1 className="text-3xl font-bold mb-4">Taller de Sublimación de Pocillos</h1>
        <p className="text-gray-600">Diseños personalizados que hacen único cada momento</p>
      </header>

      <div className="tab-navigation">
        {['design', 'gallery', 'prices'].map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {renderTabContent()}

      {isAdmin && (
        <div className="admin-alert">
          Modo Administrador Activado
        </div>
      )}
    </div>
  );
};

export default PosillosComponent;