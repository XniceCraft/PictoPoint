import React, { useEffect, useState } from "react";
import Sidebar from "../../Components/Customer/Sidebar/Sidebar";
import ProductCard from "../../Components/Customer/Card/ProductCard";
import TotalBar from "../../Components/Customer/Bar/Totalbar";
import SearchBar from "../../Components/Customer/Bar/SearchBar";
import { route } from "ziggy-js";
import axios from "axios";

const Home = () => {
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        axios
        .get("/api/products")
        .then((response) => {
            if (response.data.success) {
                setProducts(response.data.data);
            }
        })
        .catch((error) => {
            console.error("Error fetching products:", error);
        });
    }, []);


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
            <Sidebar />
            <main className="ml-72 px-8 overflow-y-auto">
                <div className="w-full py-4">
                    <h1 className="ms-2 text-3xl font-semibold mb-4">
                        Selamat Datang
                    </h1>
                    <SearchBar />
                </div>
                <div className="w-flex flex justify-center items-center mt-4">
                    <div className="w-fit grid grid-cols-2 gap-8 justify-items-center items-center pb-40 mb-40">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} onAddToCart={addToCart}/>                       ))}
                    </div>
                </div>

                <TotalBar totalPrice={totalPrice} cartItems={cartItems} setCartItems={setCartItems} />
            </main>
        </div>
    );
};

export default Home;
