import React, { useState, useEffect } from 'react';
import { fetchSalesReport } from '../../services/reportService';

const SalesReport = () => {
  const [report, setReport] = useState(null);

  useEffect(() => {
    const loadReport = async () => {
      const data = await fetchSalesReport();
      setReport(data);
    };
    loadReport();
  }, []);

  return (
    <div>
      <h2>Informe de Ventas</h2>
      {report && (
        <div>
          <p>Ventas Totales: ${report.totalSales}</p>
          <p>Productos Más Vendidos: {report.topProducts.join(', ')}</p>
        </div>
      )}
    </div>
  );
};

export default SalesReport;