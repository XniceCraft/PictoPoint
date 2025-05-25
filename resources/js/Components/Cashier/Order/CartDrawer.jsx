import { FaPlus, FaMinus, FaTrash, FaShoppingCart } from "react-icons/fa";
import { Button } from "@/Components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { calculateAmount } from "@/Utils/tax";
import formatRupiah from "@/Utils/formatRupiah";
import { Separator } from "@/Components/ui/separator";

export default function CartDrawer({
    cart,
    productMap,
    subtotal,
    incrementQty,
    decrementQty,
    deleteFromCart,
    sendCheckout
}) {
    const total = calculateAmount(subtotal);
    const isCartFilled = Object.values(cart).length > 0;
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" className="size-12 rounded-full fixed bottom-5 right-5 block bg-teal-600 hover:bg-teal-700 text-white hover:text-white text-sm">
                    <FaShoppingCart className="text-lg" />
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
                <div className="flex h-full flex-col gap-4">
                    <h1 className="font-medium text-lg">Keranjang</h1>
                    <div className="space-y-4 overflow-y-auto">
                        {!isCartFilled === 0 ? (
                            <p className="text-sm text-gray-500">Keranjang kosong</p>
                        ) : (
                            Object.values(cart).map(item => {
                                const product = productMap[item.id];
                                return (
                                    <div key={item.id} className='p-4 rounded-lg border'>
                                        <div className='flex gap-3 mb-3'>
                                            <img src={`/storage/${product.image}`} className='size-10 rounded-lg object-contain' />
                                            <div>
                                                <p className='font-medium line-clamp-1'>{product.name}</p>
                                                <p className='text-xs'>{formatRupiah(product.price * item.quantity)}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-3 flex-nowrap">
                                            <Button className="block [&_svg]:size-3" size="sm" variant="destructive" onClick={() => deleteFromCart(product.id)}><FaTrash /></Button>
                                            <div className='flex items-stretch flex-1'>
                                                <Button className="block rounded-r-none [&_svg]:size-2" size="sm" variant="outline" onClick={() => decrementQty(product.id)}><FaMinus /></Button>
                                                <div className="w-full text-xs inline-flex items-center justify-center border border-input bg-background py-2">{cart[product.id].quantity}</div>
                                                <Button className="block rounded-l-none [&_svg]:size-2" size="sm" variant="outline" onClick={() => incrementQty(product.id)}><FaPlus /></Button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>
                    {isCartFilled && (
                        <div className="mt-auto space-y-4">
                            <div className="flex justify-between items-center text-xs text-gray-600">
                                <h5>Subtotal</h5>
                                <p>{formatRupiah(subtotal)}</p>
                            </div>
                            <div className="flex justify-between items-center text-xs text-gray-600">
                                <h5>Biaya Penanganan</h5>
                                <p>{formatRupiah(total - subtotal)}</p>
                            </div>
                            <Separator/>
                            <div className="flex justify-between items-center text-xs text-gray-900 font-medium">
                                <h5>Total</h5>
                                <p>{formatRupiah(total)}</p>
                            </div>
                            <button className="block transition-colors w-full bg-teal-600 hover:bg-teal-700 rounded-lg text-white px-4 py-3 text-sm font-medium" onClick={() => sendCheckout()}>Buat Pesanan</button>
                        </div>
                    )}
                </div>
            </SheetContent>
        </Sheet >
    );
}