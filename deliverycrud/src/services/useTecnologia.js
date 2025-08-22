import { useState, useEffect } from 'react';
import axios from 'axios';

export default function useTecnologia() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await axios.get('http://localhost:8000/api/tecnologia');
                setProducts(response.data);
            } catch (error) {
                console.error('Error al obtener productos:', error);
            }
        }
        fetchProducts();
    }, []);

    return products;
}
