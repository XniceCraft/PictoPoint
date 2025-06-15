import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import InputFloating from "@/Components/Form/InputFloating";
import { useForm } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { route } from "ziggy-js";
import { useEffect } from "react";

export default function ProductUpdate({ product = null, dialogOpen, setDialogOpen }) {
    if (!product)
        return null;

    const { post, data, setData, errors, setError } = useForm({
        name: '',
        price: 0,
        stock: 0
    });

    const getProductData = () => {
        setData({
            name: product.name,
            price: product.price,
            stock: product.stock
        });
    }

    const cancel = () => {
        getProductData();
        setDialogOpen(false);
    }

    const handleChange = (e) => {
        const key = e.target.name;
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setData(values => ({
            ...values,
            [key]: value,
        }));
    }

    const submit = (e) => {
        e.preventDefault()

        if (data.price < 0) {
            setError('price', "Harga tidak boleh negatif");
            return;
        }

        if (data.stock < 0) {
            setError('stock', "Stok tidak boleh negatif");
            return;
        }

        post(route('cashier.product.update', {
            product: product.id
        }), {
            preserveState: false,
            preserveScroll: false,
        });
    }

    useEffect(() => {
        getProductData();
    }, [product])

    return (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent aria-describedby={undefined}>
                <DialogHeader>
                    <DialogTitle>{product.name}</DialogTitle>
                </DialogHeader>
                <div className="flex gap-3">
                    <img src={`/storage/${product.image}`} className="max-w-48 rounded-lg" />
                    <form onSubmit={submit}>
                        <InputFloating name="name" label="Nama" required={true} value={data.name} onChange={handleChange} error={errors.name} />
                        <InputFloating name="price" label="Harga" required={true} value={data.price} type="number" onChange={handleChange} error={errors.price} min={0} />
                        <InputFloating name="stock" label="Stok" required={true} value={data.stock} type="number" onChange={handleChange} error={errors.stock} min={0} />
                        <button type="submit" hidden></button>
                    </form>
                </div>
                <div className="flex justify-end gap-3">
                    <Button variant="outline" onClick={cancel}>Batalkan</Button>
                    <Button variant="outline" onClick={submit} className="hover:bg-teal-600 hover:text-white">Simpan</Button>
                </div>
            </DialogContent>
        </Dialog>
    );
}