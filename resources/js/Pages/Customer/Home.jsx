import React, { useEffect, useState } from "react";
import { usePage } from '@inertiajs/react';
import Sidebar from "../../Components/Customer/Sidebar/Sidebar";
import ProductCard from "../../Components/Customer/Card/ProductCard";
import SearchBar from "../../Components/Customer/Bar/SearchBar";
import HomeBottomBar from "@/Components/Customer/Bar/HomeBottomBar";

const Home = () => {
    const { categories } = usePage().props;
    const [selectedCategory, setSelectedCategory] = useState(
        categories.length > 0 ? categories[0].name : ''
    );
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        if (categories.length > 0 && selectedCategory) {
            const selected = categories.find((category) => category.name === selectedCategory);
            setProducts(selected ? selected.products : []);
        }
    }, [selectedCategory, categories]);

    const addToCart = (product, quantity) => {
        setCartItems((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            } else {
                return [...prev, { ...product, quantity }];
            }
        });
    };

    const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <div className="flex h-screen w-[1080px] mx-auto bg-white">
            <Sidebar
                onSelectCategory={(category) => {
                    setSelectedCategory(category);
                }
                }
                categories={categories}
                selectedCategory={selectedCategory}
            />
            <main className="ml-20 px-8 overflow-y-auto">
                <div className="w-full flex justify-between pt-6">
                    <div>
                        <h1 className="ms-2 text-3xl font-semibold">
                            Selamat Datang
                        </h1>
                        <p className="text-sm mb-4 ms-2 font-medium text-gray-500">
                            Silahakan pilih{" "}
                            {selectedCategory
                                ? selectedCategory
                                : "Kategori"}
                        </p>
                    </div>
                    <div className="flex items-start justify-center">
                        <SearchBar />
                    </div>
                </div>

                <div className="w-flex flex justify-center items-center mt-4">
                    <div className="w-fit grid grid-cols-3 gap-8 justify-items-center items-center pb-40 mb-40">
                        {products?.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onAddToCart={addToCart}
                            />
                        ))}
                    </div>
                </div>

                <HomeBottomBar
                    totalPrice={totalPrice}
                    cartItems={cartItems}
                    setCartItems={setCartItems}
                />
            </main>
        </div>
    );
};

export default Home;
