import React, { createContext, useState, useCallback } from 'react';

export const CardsContext = createContext();

export const CardsProvider = ({ children }) => {
    const [cards, setCards] = useState([
        { id: 1, type: "Visa", last4: "1234", main: true, name: "Juan Pérez" },
        { id: 2, type: "Mastercard", last4: "5678", main: false, name: "Juan Pérez" },
    ]);

    const addCard = useCallback((card) => {
        setCards(prev => [
            { ...card, id: Date.now(), main: prev.length === 0 },
            ...prev.map(c => ({ ...c, main: false }))
        ]);
    }, []);

    return (
        <CardsContext.Provider value={{ cards, setCards, addCard }}>
            {children}
        </CardsContext.Provider>
    );
}; 