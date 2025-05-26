export const createProductMap = (products) => {
    const map = {};
    products.forEach(product => {
        map[product.id] = product;
    });
    return map;
};

export const groupProductsByCategory = (products, categories) => {
    const grouped = {};
    categories.forEach(category => {
        grouped[category.name] = products.filter(product =>
            product.categories.some(cat => cat.name === category.name)
        );
    });
    return grouped;
};