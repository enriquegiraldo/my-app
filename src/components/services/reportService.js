import axios from 'axios';

export const fetchSalesReport = async () => {
  try {
    const response = await axios.get('/api/reports/sales');
    return response.data;
  } catch (error) {
    console.error('Error fetching sales report', error);
    return null;
  }
};

export const generatePDFReport = async (reportData) => {
  try {
    const response = await axios.post('/api/reports/generate-pdf', reportData);
    return response.data;
  } catch (error) {
    console.error('Error generating PDF report', error);
    return null;
  }
};