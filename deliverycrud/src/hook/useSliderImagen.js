import { useState, useEffect } from 'react';
import axios from 'axios';

const useSliderImages = () => {
    const [images, setImages] = useState([]);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const res = await axios.get('http://localhost:8000/api/slider');
                setImages(res.data);
            } catch (error) {
                console.error(error);
            }
        };

        fetchImages();
    }, []);

    return images;
};

export default useSliderImages;
