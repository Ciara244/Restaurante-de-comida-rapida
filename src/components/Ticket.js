import React from 'react';

const Ticket = ({ total, impuestos, totalFinal, alLimpiar, modoOscuro }) => {
  const cardClass = modoOscuro ? 'card bg-secondary text-white sticky-top' : 'card bg-white shadow sticky-top';
  const tableClass = modoOscuro ? 'table table-dark' : 'table table-light';

  return (
    <div className={cardClass} style={{ top: '20px' }}>
      <div className="card-body">
        <h3 className="text-center mb-4">Ticket</h3>
        
        <div className="table-responsive">
          <table className={tableClass}>
            <tbody>
              <tr>
                <td>Subtotal:</td>
                <td className="text-end fw-bold">{total.toFixed(2)} €</td>
              </tr>
              <tr>
                <td>Impuestos (7%):</td>
                <td className="text-end text-danger fw-bold">{impuestos.toFixed(2)} €</td>
              </tr>
              <tr className="table-active fs-4">
                <td><strong>Total:</strong></td>
                <td className="text-end fw-bold">{totalFinal.toFixed(2)} €</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="d-grid gap-3 mt-4">
          <button className="btn btn-success btn-lg py-3" onClick={() => alert("¡Pedido enviado!")}>
            Imprimir Ticket
          </button>
          <button className="btn btn-danger btn-lg py-3 text-white" onClick={alLimpiar}>
            Borrar Pedido
          </button>
        </div>
      </div>
    </div>
  );
};

export default Ticket;