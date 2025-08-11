import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

export const apiService = {
    getProducts: async () => {
        try {
            const response = await axios.get(`${API_BASE_URL}/productos`);
            return response.data;
        } catch (error) {
            console.error('Error fetching products', error);
            throw error;
        }
    },
    // Otros métodos de servicio según tus necesidades
    createProduct: async (product) => {
        try {
            const response = await axios.post(`${API_BASE_URL}/productos`, product);
            return response.data;
        } catch (error) {
            console.error('Error creating product', error);
            throw error;
        }
    },
    // Añade más métodos según los endpoints de tu backend
};