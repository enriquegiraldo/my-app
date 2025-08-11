import React from 'react';
import HomePage from './components/HomePage';


// Professional store image selection
const topImages = [
  'imagenes_tienda/tienda de tecnología tipo papelería miscelánea.png', 
  'imagenes_tienda/login-image.jpg', 
  'imagenes_tienda/consultoria-tecnologica.png', 
  'imagenes_tienda/servicios-digitales.jpg', 
  'imagenes_tienda/desarrollo-web.png',
  'imagenes_tienda/Camisetsa estampada.jpg',
  'imagenes_tienda/botilito-sublimacion.jpg',
  'imagenes_tienda/una tienda de peluches espectacular.png'


];

const bottomImages = [
  'imagenes/software-desarrollo.jpg', 
  'imagenes/marketing-digital.jpg',
  'imagenes/diseno-web.jpg', 
  'imagenes/cloud-computing.jpg'
];

const topLinks = [
 '/components/DesayunoComponent', 
 '/servicios/innovacion', 
 '/servicios/digitales', 
 '/servicios/consultoria', 
 '/servicios/desarrollo-web',
 '/servicios/PosillosComponent',
 '/servicios/TazasComponent'
];

const bottomLinks = [
 '/productos/software', 
 '/productos/marketing', 
 '/productos/diseno', 
 '/productos/cloud',
 '/productos/CamisetasComponent',
 '/productos/GorraComponent'
];

// Definir los tipos de componentes
const topComponentTypes = [
  'Tecnologias',
  'Login',
  'Papeleria',
  'Peluches',
  'Anchetas',
  'posillos',
  'tazas',
  'camisetas',
  'Gorras',
  'Desayunos'
];

const bottomComponentTypes = [
 'Anchetas', 
 'Camisetas', 
 'Desayunos', 
 'Gorras',
 'PosillosComponent',
  'TazasComponent',
  'CamisetasComponent',
  'GorraComponent',
  'DesayunoComponent'
];

function App() {
  return (
    <div className="App"
    style={{
      backgroundImage: `url('/imagenes_tienda/tienda (9).jpg')`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      minHeight: '100vh',
      position: 'relative'
    }}
    >
      <HomePage
        pageTitle="CENTRO DE INNOVACIÓN TECNOLÓGICA" 
        topTitle="NUESTROS SERVICIOS PROFESIONALES" 
        bottomTitle="EXPLORA NUESTROS PRODUCTOS DIGITALES" 
        topImages={topImages} 
        bottomImages={bottomImages} 
        topComponentTypes={topComponentTypes}
        bottomComponentTypes={bottomComponentTypes}
        topLinks={topLinks} 
        bottomLinks={bottomLinks} 
      />
    </div>
  );
}

export default App;






