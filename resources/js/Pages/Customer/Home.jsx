import { useEffect, useState, useMemo } from "react";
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

    const changeCategory = (category) => {
        setSelectedCategory(category);
    }

    const increaseQty = (product) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[product.id]) {
                newCart[product.id] = {
                    id: product.id,
                    quantity: 1
                };
                return newCart;
            }
            if (newCart[product.id].quantity + 1 > product.stock) {
                toast.error("Pesanan melebihi stock")
                return newCart;
            }
            newCart[product.id].quantity += 1;
            return newCart;
        });
    };

    const decreaseQty = (product) => {
        setCartItems(prevCart => {
            const newCart = { ...prevCart };
            if (!newCart[product.id])
                return newCart;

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
            if (newCart[id])
                delete newCart[id];
            return newCart;
        });
    }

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
            <div className="flex h-screen w-full bg-white">
                <div className="max-w-[1080px] w-full mx-auto">
                    <Sidebar
                        onSelectCategory={changeCategory}
                        selectedCategory={selectedCategory}
                        categories={categories}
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
                </div>
            </div>
        </>
    );
};

export default Home;
