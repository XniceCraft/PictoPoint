import { useMemo } from "react";
import { usePage, Head } from '@inertiajs/react';
import Sidebar from "@/Components/Customer/Sidebar/Sidebar";
import ProductCard from "@/Components/Customer/Card/ProductCard";
import SearchBar from "@/Components/Customer/Bar/SearchBar";
import HomeBottomBar from "@/Components/Customer/Bar/HomeBottomBar";
import { useCart } from "@/hooks/useCart";
import { useSearch } from "@/hooks/useSearch";
import { useCategoryScroll } from "@/hooks/useCategoryScroll";
import { createProductMap, groupProductsByCategory } from "@/Utils/productUtils";

export default function Home () {
    const { products, categories } = usePage().props;

    const productMap = useMemo(() => createProductMap(products), [products]);
    const groupedProducts = useMemo(() => groupProductsByCategory(products, categories), [products, categories]);

    const { selectedCategory, categoryRefs, changeCategory } = useCategoryScroll(categories, '');
    const { search, currentProduct, onChangeSearch, clearSearch } = useSearch(products, selectedCategory);
    const { 
        cartItems, 
        setCartItems, 
        totalPrice, 
        increaseQty, 
        decreaseQty, 
        deleteFromCart, 
        addQty 
    } = useCart(productMap);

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
                    <section className="w-full flex justify-between pt-6">
                        <div>
                            <h1 className="ms-2 text-3xl font-semibold">Selamat Datang</h1>
                            <p className="text-sm mb-4 ms-2 font-medium text-gray-500">
                                Silahkan pilih {selectedCategory ? selectedCategory : "Kategori"}
                            </p>
                        </div>
                        <div className="flex items-start justify-center">
                            <SearchBar value={search} onChange={onChangeSearch} clearSearch={clearSearch} />
                        </div>
                    </section>

                    {search.trim() !== '' ? (
                        <div className="w-fit grid grid-cols-3 gap-8 justify-items-center items-center pb-40 mb-40 mt-4">
                            {currentProduct.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    cartItems={cartItems}
                                    product={product}
                                    addQty={addQty}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-8 pb-40 mb-40">
                            {categories.map((category) => (
                                <div
                                    key={category.id}
                                    ref={categoryRefs[category.name]}
                                    data-category={category.name}
                                    className="min-h-[200px]"
                                >
                                    <h2 className="text-xl font-bold mb-4">{category.name}</h2>
                                    <div className="grid grid-cols-3 gap-8 justify-items-center">
                                        {groupedProducts[category.name]?.map((product) => (
                                            <ProductCard
                                                key={product.id}
                                                product={product}
                                                cartItems={cartItems}
                                                addQty={addQty}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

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
        </>
    );
};
