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
                const matchesCategory = product.categories.some(
                    category => category.name.toLowerCase() === selectedCategory.toLowerCase()
                );
                const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
                return matchesCategory && matchesSearch;
            });
            setCurrentProducts(filtered);
        } else {
            setCurrentProducts([]);
        }
    }, [selectedCategory, search, products]);

    return {
        search,
        currentProduct,
        onChangeSearch,
        clearSearch
    };
};