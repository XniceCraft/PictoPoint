import { useState, useEffect } from 'react';

export const useSearch = (products, selectedCategory) => {
    const [search, setSearch] = useState('');
    const [currentProduct, setCurrentProducts] = useState([]);

    const onChangeSearch = (e) => {
        setSearch(e.target.value);
    };

    const clearSearch = () => {
        setSearch('');
    };

    useEffect(() => {
        if (search.trim() !== '') {
            const filtered = products.filter((product) => {
                const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
                return matchesSearch;
            });
            setCurrentProducts(filtered);
        } else {
            setCurrentProducts([]);
        }
    }, [search, products]);
    return {
        search,
        currentProduct,
        onChangeSearch,
        clearSearch
    };
};