// Tambahan import
import React, { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { usePage, Head } from '@inertiajs/react';
import toast from "react-hot-toast";
import Sidebar from "@/Components/Customer/Sidebar/Sidebar";
import ProductCard from "@/Components/Customer/Card/ProductCard";
import SearchBar from "@/Components/Customer/Bar/SearchBar";
import HomeBottomBar from "@/Components/Customer/Bar/HomeBottomBar";

const Home = () => {
     const { products, categories } = usePage().props;
    const productMap = useMemo(() => {
        const map = {};
        products.forEach(product => {
            map[product.id] = product;
        });
        return map;
    }, [products]);

    const [selectedCategory, setSelectedCategory] = useState(categories[0].name);
    const [currentProduct, setCurrentProducts] = useState([]);
    const [cartItems, setCartItems] = useState({});
    const [search, setSearch] = useState('');
    const totalPrice = useMemo(() => {
        return Object.values(cartItems).reduce((acc, item) => acc + productMap[item.id].price * item.quantity, 0);
    }, [cartItems]);

    useEffect(() => {
        const filtered = products.filter((product) => {
            const matchesCategory = product.categories.some(
                category => category.name.toLowerCase() === selectedCategory.toLowerCase()
            );
            const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
            return matchesCategory && matchesSearch;
        });
        setCurrentProducts(filtered);
    }, [selectedCategory, search]);

    const onChangeSearch = (e) => {
        setSearch(e.target.value);
    };

    const clearSearch = () => {
        setSearch('');
    }

    const groupedProducts = useMemo(() => {
        const grouped = {};
        categories.forEach(category => {
            grouped[category.name] = products.filter(product =>
                product.categories.some(cat => cat.name === category.name)
            );
        });
        return grouped;
    }, [products, categories]);

    const categoryRefs = useMemo(() => {
        const refs = {};
        categories.forEach(cat => {
            refs[cat.name] = React.createRef();
        });
        return refs;
    }, [categories]);

    const changeCategory = (category) => {
        setSelectedCategory(category);
        const ref = categoryRefs[category];
        if (ref && ref.current) {
            ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const observeSections = useCallback(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visible.length > 0) {
                    const categoryName = visible[0].target.getAttribute('data-category');
                    setSelectedCategory(categoryName);
                }
            },
            {
                root: null,
                rootMargin: '0px',
                threshold: 0.5,
            }
        );

        Object.values(categoryRefs).forEach(ref => {
            if (ref.current) observer.observe(ref.current);
        });

        return () => observer.disconnect();
    }, [categoryRefs]);

    useEffect(() => {
        const cleanup = observeSections();
        return cleanup;
    }, [observeSections]);

    const increaseQty = (product) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[product.id]) {
                newCart[product.id] = { id: product.id, quantity: 1 };
                return newCart;
            }
            if (newCart[product.id].quantity + 1 > product.stock) {
                toast.error("Pesanan melebihi stock");
                return newCart;
            }
            newCart[product.id].quantity += 1;
            return newCart;
        });
    };

    const decreaseQty = (product) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[product.id]) return newCart;
            if (newCart[product.id].quantity > 1) {
                newCart[product.id].quantity -= 1;
                return newCart;
            }
            delete newCart[product.id];
            return newCart;
        });
    };

    const deleteFromCart = (id) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            delete newCart[id];
            return newCart;
        });
    };

    const addQty = (product, qty) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[product.id]) {
                if (product.stock - qty < 0) {
                    toast.error("Pesanan melebihi stock")
                    return newCart;
                }

                newCart[product.id] = {
                    id: product.id,
                    quantity: qty
                };
                return newCart;
            }
            if (newCart[product.id].quantity + qty > product.stock) {
                toast.error("Pesanan melebihi stock")
                return newCart;
            }
            newCart[product.id].quantity += qty;
            return newCart;
        });
    };

    return (
        <>
            <Head>
                <title>Pesan - PictoPoint</title>
            </Head>
            <div className="flex h-screen w-[1080px] mx-auto bg-white">
                <Sidebar
                    onSelectCategory={changeCategory}
                    selectedCategory={selectedCategory}
                    categories={categories}
                />
                <main className="ml-20 px-8 overflow-y-auto">
                    <div className="w-full flex justify-between pt-6">
                        <div>
                            <h1 className="ms-2 text-3xl font-semibold">Selamat Datang</h1>
                            <p className="text-sm mb-4 ms-2 font-medium text-gray-500">
                                Silahkan pilih kategori
                            </p>
                        </div>
                        <div className="flex items-start justify-center">
                            <SearchBar />
                        </div>
                    </div>

                    <div className="space-y-8 pb-40 mb-40">
                        {categories.map((category) => (
                            <div
                                key={category.id}
                                ref={categoryRefs[category.name]}
                                data-category={category.name}
                            >
                                <h2 className="text-xl font-bold mb-4">{category.name}</h2>
                                <div className="grid grid-cols-3 gap-8 justify-items-center">
                                    {groupedProducts[category.name]?.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            product={product}
                                            cartItems={cartItems}
                                            increaseQty={increaseQty}
                                            decreaseQty={decreaseQty}
                                            deleteFromCart={deleteFromCart}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <HomeBottomBar
                        productMap={productMap}
                        increaseQty={increaseQty}
                        decreaseQty={decreaseQty}
                        deleteFromCart={deleteFromCart}
                        totalPrice={totalPrice}
                        cartItems={cartItems}
                        setCartItems={setCartItems}
                    />
                    <main className="ml-20 px-8 overflow-y-auto">
                        <section className="w-full flex justify-between pt-6">
                            <div>
                                <h1 className="ms-2 text-3xl font-semibold">
                                    Selamat Datang
                                </h1>
                                <p className="text-sm mb-4 ms-2 font-medium text-gray-500">
                                    Silahkan pilih{" "}
                                    {selectedCategory
                                        ? selectedCategory
                                        : "Kategori"}
                                </p>
                            </div>
                            <div>
                                <SearchBar value={search} onChange={onChangeSearch} clearSearch={clearSearch} />
                            </div>
                        </section>

                        <div className="w-flex flex justify-center items-center mt-4">
                            <div className="w-fit grid grid-cols-3 gap-8 justify-items-center items-center pb-40 mb-40">
                                {currentProduct?.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        cartItems={cartItems}
                                        product={product}
                                        addQty={addQty}
                                    />
                                ))}
                            </div>
                        </div>

                        <HomeBottomBar
                            productMap={productMap}
                            increaseQty={increaseQty}
                            decreaseQty={decreaseQty}
                            deleteFromCart={deleteFromCart}
                            totalPrice={totalPrice}
                            cartItems={cartItems}
                            setCartItems={setCartItems}
                        />
                    </main>
                </main>
            </div>
        </>
    );
};

export default Home;
