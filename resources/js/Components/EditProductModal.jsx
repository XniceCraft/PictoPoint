import { useForm } from '@inertiajs/react'
import { Modal } from "flowbite-react";
import { useEffect, useState } from 'react';
import Select from 'react-select';
import { GoPencil } from "react-icons/go";
import { FiTrash2 } from "react-icons/fi";
import axios from 'axios';
import asset from '../Utils/assetResolve';

export default function EditProgressModal({ rowData, setRowData, openModal, setOpenModal, categories }) {
    const { data, setData, post, progress } = useForm({
        name: "",
        description: "",
        price: 0,
        stock: 0,
        image: null,
        categories: [],
    });

    const [currentCategory, setCategory] = useState([]);

    function handleCategory(val) {
        setCategory(val);
        setData('categories', val.map((item) => item.value));
    }

    useEffect(() => {
        if (rowData) {
            setData('name', rowData.name);
            setData('description', rowData.description);
            setData('price', rowData.price);
            setData('stock', rowData.stock);
            setData('categories', rowData.categories.map((value) => {
                return value.id;
            }));
            setCategory(rowData.categories.map((value) => {
                return { "value": value.id, "label": value.name };
            }));
            axios.get(asset(rowData.image) ,{responseType: 'blob'}).then(resp => setData('image', resp.data));
        }
    }, [rowData]);

    function formSubmit(e) {
        e.preventDefault();
        post(`/admin/products/${rowData.slug}`, {
            forceFormData: true,
            onSuccess: () => {
                setOpenModal(false);
                setRowData(null);
            }
        });
    }

    return <Modal show={openModal} size="md" onClose={() => { setOpenModal(false); setRowData(null); }} dismissible className="font-outfit">
        <Modal.Header>Tambahkan Produk</Modal.Header>
        <Modal.Body>
            <div>
                <form onSubmit={formSubmit}>
                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-sm text-gray-900" htmlFor="nama-input">Nama Produk</label>
                        <input type="text" className="block w-full rounded-lg border border-gray-300" required id="nama-input" name="name" value={data.name} onChange={e => setData('name', e.target.value)} />
                    </div>
                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-sm text-gray-900" htmlFor="deskripsi-input">Deskripsi</label>
                        <textarea rows={4} className="block w-full text-gray-900 bg-gray-50 rounded-lg border border-gray-300" required id="deskripsi-input" name="description" onChange={e => setData('description', e.target.value)} value={data.description}></textarea>
                    </div>
                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-sm text-gray-900" htmlFor="harga-input">Harga</label>
                        <input type="number" className="block w-full rounded-lg border border-gray-300" required id="harga-input" name="price" value={data.price} onChange={e => setData('price', e.target.value)} min="0" />
                    </div>
                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-sm text-gray-900" htmlFor="stok-input">Stok</label>
                        <input type="number" className="block w-full rounded-lg border border-gray-300" required id="stok-input" name="stock" value={data.stock} onChange={e => setData('stock', e.target.value)} min="0" />
                    </div>
                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-sm text-gray-900">Kategori</label>
                        <Select
                            closeMenuOnSelect={false}
                            isMulti
                            options={categories}
                            value={currentCategory}
                            onChange={handleCategory}
                            className="z-[2]"
                        />
                    </div>
                    <div className='mb-5'>
                        <div className="flex items-center justify-center w-full mb-3">
                            <label
                                htmlFor="dropzone-file"
                                className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50  hover:bg-gray-100 relative"
                            >
                                {
                                    data.image && (
                                        <>
                                            <img src={URL.createObjectURL(data.image)} onLoad={(elem) => URL.revokeObjectURL(elem.target.src)} alt="preview" className="w-full h-full object-contain" />
                                            <div className="w-full h-full absolute bg-black/30 flex items-center justify-center text-white opacity-0 hover:opacity-100 z-[1] transition-opacity">
                                                <GoPencil />
                                                <span className="ms-2 font-medium text-xl">Ubah</span>
                                            </div>
                                        </>
                                    )
                                }
                                {
                                    !data.image &&
                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <svg
                                            className="w-8 h-8 mb-4 text-gray-500"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 20 16"
                                        >
                                            <path
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                                            />
                                        </svg>
                                        <p className="mb-2 text-sm text-gray-500">
                                            Unggah foto makanan di sini
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            PNG atau JPG
                                        </p>
                                    </div>
                                }
                                <input
                                    id="dropzone-file"
                                    type="file"
                                    className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                                    onChange={e => setData('image', e.target.files[0])}
                                    accept="image/png, image/jpg, image/jpeg"
                                />
                            </label>
                        </div>
                        {progress && (
                            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-3">
                                <div
                                    className="bg-blue-600 h-2.5 rounded-full"
                                    style={{ width: `${progress.percentage}%` }}
                                ></div>
                            </div>
                        )}
                        {data.image &&
                            <button className="block bg-red-500 text-white rounded-lg py-2.5 px-4 text-center text-xs" type="button" onClick={() => { setData('image', null); document.getElementById("dropzone-file").value = '' }}>
                                <FiTrash2 className="inline-block align-middle" />
                                <span className="ms-2 align-middle">
                                    Gambar
                                </span>
                            </button>
                        }
                    </div>
                    <button className="block w-full p-2.5 text-center bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition-colors">Submit</button>
                </form>
            </div>
        </Modal.Body>
    </Modal>;
}