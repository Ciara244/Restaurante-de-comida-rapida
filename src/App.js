import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

// --- IMPORTAMOS LOS COMPONENTES Y DATOS ---
import { Menu } from './components/Menu';
import Producto from './components/Producto';
import Ticket from './components/Ticket';

function App() {
  // Estados (Memoria)
  const [cantidades, setCantidades] = useState({});
  const [modoOscuro, setModoOscuro] = useState(false);

  // Lógica: Sumar o restar cantidad
  const manejarCambioCantidad = (id, delta) => {
    setCantidades(antes => {
      const actual = antes[id] || 0;
      const nuevo = actual + delta;
      // Evitamos negativos
      if (nuevo < 0) return antes;
      return { ...antes, [id]: nuevo };
    });
  };

  // Lógica: Calcular dinero
  const calcularTotales = () => {
    let subtotal = 0;
    Menu.forEach(item => {
      subtotal += item.precio * (cantidades[item.id] || 0);
    });
    const impuestos = subtotal * 0.07;
    return { subtotal, impuestos, totalFinal: subtotal + impuestos };
  };

  const { subtotal, impuestos, totalFinal } = calcularTotales();

  // Estilo global
  const themeClass = modoOscuro ? 'bg-dark text-white' : 'bg-light text-dark';

  return (
    <div className={`min-vh-100 p-4 ${themeClass}`}>
      <div className="container">
        
        {/* ENCABEZADO */}
        <header className="d-flex justify-content-between align-items-center mb-5 border-bottom pb-3">
          <h1>Cafetería Lomo de la Herradura</h1>
          
          <div className="form-check form-switch">
            <input 
              className="form-check-input" 
              type="checkbox" 
              id="darkModeSwitch"
              checked={modoOscuro}
              onChange={() => setModoOscuro(!modoOscuro)}
              style={{ transform: 'scale(1.5)', cursor: 'pointer' }}
            />
            <label className="form-check-label ms-2 fs-5" htmlFor="darkModeSwitch">
              {modoOscuro ? 'Modo Noche' : 'Modo Día'}
            </label>
          </div>
        </header>

        <div className="row g-4">
          
          {/* ZONA IZQUIERDA: LISTA DE PLATOS */}
          <div className="col-md-8">
            <div className="row g-3">
              {Menu.map((item) => (
                <Producto 
                  key={item.id}
                  producto={item}
                  cantidad={cantidades[item.id] || 0}
                  alCambiarCantidad={manejarCambioCantidad}
                  modoOscuro={modoOscuro}
                />
              ))}
            </div>
          </div>

          {/* ZONA DERECHA: RESUMEN Y PAGO */}
          <div className="col-md-4">
            <Ticket 
              total={subtotal}
              impuestos={impuestos}
              totalFinal={totalFinal}
              alLimpiar={() => setCantidades({})}
              modoOscuro={modoOscuro}
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;