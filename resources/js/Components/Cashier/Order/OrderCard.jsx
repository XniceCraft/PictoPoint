import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";
import { Button } from '@/Components/ui/button';
import { Separator } from '@/Components/ui/separator';
import formatRupiah from '@/Utils/formatRupiah';

export default function OrderCard({ product, cart, deleteFromCart, incrementQty, decrementQty }) {
    return (
        <div className='max-w-64 w-full bg-white rounded-xl border' key={product.id}>
            <div className='flex p-4'>
                <img src={`/storage/${product.image}`} className='rounded-xl size-20 border object-cover' />
                <div className='px-4'>
                    <h3 className='font-medium line-clamp-1'>{product.name}</h3>
                    <p className={`font-medium text-xs ${product.stock < 6 ? "text-red-600" : "text-gray-700"} mb-4`}>Stok: {product.stock}</p>
                    <p className="text-sm text-gray-700">{formatRupiah(product.price)}</p>
                </div>
            </div>
            <Separator />
            {
                cart[product.id] ? (
                    <div className="p-4 flex gap-3 flex-nowrap">
                        <Button className="block [&_svg]:size-3" variant="destructive" onClick={() => deleteFromCart(product.id)}><FaTrash /></Button>
                        <div className='flex items-stretch flex-1'>
                            <Button className="block rounded-r-none [&_svg]:size-2" variant="outline" onClick={() => decrementQty(product.id)}><FaMinus /></Button>
                            <div className="w-full text-sm inline-flex items-center justify-center border border-input bg-background py-2">{cart[product.id].quantity}</div>
                            <Button className="block rounded-l-none [&_svg]:size-2" variant="outline" onClick={() => incrementQty(product.id)}><FaPlus /></Button>
                        </div>
                    </div>
                ) : (
                    <div className="p-4 w-full">
                        <Button className="block ms-auto text-xs" variant="outline" onClick={() => incrementQty(product.id)}>Tambah</Button>
                    </div>
                )
            }
        </div>
    );
}