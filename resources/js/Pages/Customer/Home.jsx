import React, { useEffect, useState } from "react";
import Sidebar from "../../Components/Customer/Sidebar/Sidebar";
import ProductCard from "../../Components/Customer/Card/ProductCard";
import SearchBar from "../../Components/Customer/Bar/SearchBar";
import { route } from "ziggy-js";
import axios from "axios";
import HomeBottomBar from "@/Components/Customer/Bar/HomeBottomBar";

const Home = () => {
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);

    // Ambil semua kategori dan produk (hanya sekali)
    useEffect(() => {
        axios
            .get("/api/categories-with-products")
            .then((res) => {
                setCategories(res.data.data);
                if (res.data.data.length > 0) {
                    setSelectedCategory(res.data.data[0]); // default: kategori pertama
                    setProducts(res.data.data[0].products); // tampilkan produk default
                }
            })
            .catch((err) => console.error("Gagal ambil data:", err));
    }, []);

    // Jika kategori berubah, tampilkan produk dari kategori itu
    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
        setProducts(category.products);
    };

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
                    setProducts(category.products);
                }}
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
                                ? selectedCategory.name
                                : "Kategori"}
                        </p>
                    </div>
                    <div className="flex items-start justify-center">
                        <SearchBar />
                    </div>
                </div>

                <div className="w-flex flex justify-center items-center mt-4">
                    <div className="w-fit grid grid-cols-3 gap-8 justify-items-center items-center pb-40 mb-40">
                        {products.map((product) => (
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
