import React from 'react';

const Producto = ({ producto, cantidad, alCambiarCantidad, modoOscuro }) => {
  // Elegimos colores según el modo
  const productoClass = modoOscuro ? 'card bg-secondary text-white mb-3' : 'card bg-white mb-3 shadow-sm';
  
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className={productoClass} style={{ height: '100%' }}>
        <div className="card-body text-center d-flex flex-column justify-content-between">
          <div>
            <h5 className="card-title fw-bold">{producto.nombre}</h5>
            <p className="card-text fs-5">{producto.precio.toFixed(2)} €</p>
          </div>
          
          {/* Botón - */}
          <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
            <button 
              className="btn btn-danger btn-lg px-3" 
              onClick={() => alCambiarCantidad(producto.id, -1)}
            >
              -
            </button>
            
            {/* Cantidad */}
            <span className="fs-2 fw-bold" style={{minWidth: '40px'}}>
              {cantidad}
            </span>
            
            {/* Botón + */}
            <button 
              className="btn btn-success btn-lg px-3" 
              onClick={() => alCambiarCantidad(producto.id, 1)}
            >
              +
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Producto;