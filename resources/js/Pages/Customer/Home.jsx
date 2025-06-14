import { useEffect, useMemo, memo } from "react";
import { usePage, router, Head } from '@inertiajs/react';
import { useCart } from "@/hooks/useCart";
import { useSearch } from "@/hooks/useSearch";
import { useCategoryScroll } from "@/hooks/useCategoryScroll";
import { createProductMap, groupProductsByCategory } from "@/Utils/productUtils";
import Sidebar from "@/Components/Customer/Sidebar/Sidebar";
import ProductCard from "@/Components/Customer/Card/ProductCard";
import SearchBar from "@/Components/Customer/Bar/SearchBar";
import HomeBottomBar from "@/Components/Customer/Bar/HomeBottomBar";
import useAudio from "@/Utils/useAudio";

export default function Home() {
    const { products, categories } = usePage().props;

    const productMap = useMemo(() => createProductMap(products), [products]);
    const groupedProducts = useMemo(() => groupProductsByCategory(products, categories), [products, categories]);

    const { search, currentProduct, onChangeSearch, clearSearch } = useSearch(products, '');
    const { selectedCategory, categoryRefs, changeCategory } = useCategoryScroll(categories, search);

    const {
        cartItems,
        setCartItems,
        totalPrice,
        increaseQty,
        decreaseQty,
        deleteFromCart,
        addQty,
        checkout
    } = useCart(productMap);

    const { play: playTouch } = useAudio('/assets/sfx/Touch.m4a');
    const { play: playErase } = useAudio('/assets/sfx/Erase.m4a');

    const searchResults = useMemo(() => {
        if (search.trim() === '') return [];
        return currentProduct;
    }, [currentProduct, search]);

    const refresh = () => {
        router.reload({
            only: ['products'],
            preserveScroll: true,
            preserveState: false,
        });
    }

    useEffect(() => {
        window.Echo.channel("product")
            .listen('.data.update', (e) => {
                const items = Object.values(cartItems);
                if (items.length == 0)
                    refresh();
            });

        window.Echo.channel("order-event")
            .listen('.order.created', (e) => {
                const items = Object.values(cartItems);
                if (items.length == 0)
                    refresh();
            });

        return () => {
            window.Echo.leave("product");
            window.Echo.leave("order-event");
        };
    }, []);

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

                <main
                    className="ml-20 w-full px-8 overflow-y-auto pb-48"
                    style={{
                        scrollBehavior: 'smooth',
                        willChange: 'scroll-position',
                        transform: 'translateZ(0)'
                    }}
                >
                    <section className="w-full flex justify-between items-center pt-6">
                        <div>
                            <h1 className="text-3xl font-semibold">Selamat Datang</h1>
                            <p className="text-sm mb-4 font-medium text-gray-500">
                                Silahkan pilih Makanan dan Minuman
                            </p>
                        </div>
                        <SearchBar value={search} onChange={onChangeSearch} clearSearch={clearSearch} />
                    </section>

                    {search.trim() !== '' ? (
                        <div className="w-fit grid grid-cols-3 gap-8 justify-items-center items-center mt-4 mb-8">
                            {searchResults.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    cartItems={cartItems}
                                    product={product}
                                    addQty={addQty}
                                    playTouch={playTouch}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-8 mb-8">
                            {categories.map((category) => (
                                <CategorySection
                                    key={category.id}
                                    category={category}
                                    categoryRef={categoryRefs[category.name]}
                                    products={groupedProducts[category.name] || []}
                                    cartItems={cartItems}
                                    addQty={addQty}
                                    playTouch={playTouch}
                                />
                            ))}
                        </div>
                    )}
                </main>

                <HomeBottomBar
                    productMap={productMap}
                    increaseQty={increaseQty}
                    decreaseQty={decreaseQty}
                    deleteFromCart={deleteFromCart}
                    totalPrice={totalPrice}
                    cartItems={cartItems}
                    setCartItems={setCartItems}
                    playTouch={playTouch}
                    playErase={playErase}
                    checkout={checkout}
                />
            </div>
        </>
    );
};

const CategorySection = memo(({ category, categoryRef, products, cartItems, addQty, playTouch }) => (
    <section
        ref={categoryRef}
        data-category={category.name}
        className="min-h-[200px] mb-16"
        style={{ contain: 'layout style paint' }}
    >
        <div className="sticky top-0 bg-white z-10 pb-4 mb-6 border-b border-gray-100">
            <div className="flex items-center">
                <div className="flex-1 h-px bg-gray-200"></div>
                <h2 className="mx-4 text-xl font-bold text-gray-800 bg-white px-3">
                    {category.name}
                </h2>
                <div className="flex-1 h-px bg-gray-200"></div>
            </div>
        </div>

        <div className="grid grid-cols-3 gap-8 justify-items-center">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    cartItems={cartItems}
                    addQty={addQty}
                    playTouch={playTouch}
                />
            ))}
        </div>
    </section>
));