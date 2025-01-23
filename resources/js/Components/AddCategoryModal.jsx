import { useForm } from '@inertiajs/react'
import { Modal } from "flowbite-react";

export default function AddCategoryModal({ openModal, setOpenModal }) {
    const { data, setData, post } = useForm({
        name: "",
    });

    function formSubmit(e) {
        e.preventDefault();
        post('/admin/categories', {
            forceFormData: true,
            onSuccess: () => {
                setOpenModal(false);
            }
        });
    }

    return <Modal show={openModal} size="md" onClose={() => setOpenModal(false)} dismissible className="font-outfit">
        <Modal.Header>Tambahkan Kategori</Modal.Header>
        <Modal.Body>
            <div>
                <form onSubmit={formSubmit}>
                    <div className="mb-5">
                        <label className="block mb-2 font-medium text-sm text-gray-900" htmlFor="nama-input">Nama Kategori</label>
                        <input type="text" className="block w-full rounded-lg border border-gray-300" required id="nama-input" name="name" value={data.name} onChange={e => setData('name', e.target.value)} />
                    </div>
                    <button className="block w-full p-2.5 text-center bg-blue-500 text-white rounded-lg hover:bg-blue-700 transition-colors">Submit</button>
                </form>
            </div>
        </Modal.Body>
    </Modal>;
}