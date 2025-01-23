import AdminLayout from "../Layouts/AdminLayout";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import AddProductModal from "../../Components/AddProductModal";
import AddCategoryModal from "../../Components/AddCategoryModal";
import EditProductModal from "../../Components/EditProductModal";
import EditCategoryModal from "../../Components/EditCategoryModal";

export default function Products({ products, categories }) {
  const [openAddProductModal, setOpenAddProductModal] = useState(false);
  const [openAddCategoryModal, setOpenAddCategoryModal] = useState(false);
  const [openEditProductModal, setOpenEditProductModal] = useState(false);
  const [productEditData, setProductEditData] = useState(null);
  const [openEditCategoryModal, setOpenEditCategoryModal] = useState(false);
  const [categoryEditData, setCategoryEditData] = useState(null);

  const selectCategory = categories.map((value) => {
    return { "value": value.id, "label": value.name };
  });

  return (
    <>
      <AdminLayout current="/admin/products">
        <div className="flex flex-nowrap items-center justify-between">
          <h1 className="text-lg font-medium">Kategori</h1>
          <div className="ms-auto">
            <button className="block py-2 px-4 rounded-lg bg-blue-600 text-white text-sm" onClick={() => setOpenAddCategoryModal(true)}>
              <FiPlus className="inline-block align-middle" />
              <span className="ms-1 align-middle">
                Tambah
              </span>
            </button>
          </div>
        </div>
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-3 mb-5">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Nama Kategori
                </th>
                <th scope="col" className="px-6 py-3">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {categories.map((value, index) => {
                return <tr className="bg-white border-b" key={index}>
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                  >
                    {value.name}
                  </th>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => { setCategoryEditData(value); setOpenEditCategoryModal(true) }}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              })}
            </tbody>
          </table>
        </div>
        <div className="flex flex-nowrap items-center justify-between">
          <h1 className="text-lg font-medium">Daftar Produk</h1>
          <div className="ms-auto">
            <button className="block py-2 px-4 rounded-lg bg-blue-600 text-white text-sm" onClick={() => setOpenAddProductModal(true)}>
              <FiPlus className="inline-block align-middle" />
              <span className="ms-1 align-middle">
                Tambah
              </span>
            </button>
          </div>
        </div>
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg mt-3">
          <table className="w-full text-sm text-left rtl:text-right text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Nama Produk
                </th>
                <th scope="col" className="px-6 py-3">
                  <div className="flex items-center">
                    Harga
                    <a href="#">
                      <svg
                        className="w-3 h-3 ms-1.5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                      </svg>
                    </a>
                  </div>
                </th>
                <th scope="col" className="px-6 py-3">
                  <div className="flex items-center">
                    Stok
                    <a href="#">
                      <svg
                        className="w-3 h-3 ms-1.5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                      </svg>
                    </a>
                  </div>
                </th>
                <th scope="col" className="px-6 py-3">
                  <div className="flex items-center">
                    Kategori
                    <a href="#">
                      <svg
                        className="w-3 h-3 ms-1.5"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M8.574 11.024h6.852a2.075 2.075 0 0 0 1.847-1.086 1.9 1.9 0 0 0-.11-1.986L13.736 2.9a2.122 2.122 0 0 0-3.472 0L6.837 7.952a1.9 1.9 0 0 0-.11 1.986 2.074 2.074 0 0 0 1.847 1.086Zm6.852 1.952H8.574a2.072 2.072 0 0 0-1.847 1.087 1.9 1.9 0 0 0 .11 1.985l3.426 5.05a2.123 2.123 0 0 0 3.472 0l3.427-5.05a1.9 1.9 0 0 0 .11-1.985 2.074 2.074 0 0 0-1.846-1.087Z" />
                      </svg>
                    </a>
                  </div>
                </th>
                <th scope="col" className="px-6 py-3">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {products.map((value) => {
                return <tr className="bg-white border-b" key={value.id}>
                  <th
                    scope="row"
                    className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap"
                  >
                    {value.name}
                  </th>
                  <td className="px-6 py-4">{value.price}</td>
                  <td className="px-6 py-4">{value.stock}</td>
                  <td className="px-6 py-4">{value.categories.map(item => item.name).join(", ")}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => { setProductEditData(value); setOpenEditProductModal(true) }}
                      className="font-medium text-blue-600 hover:underline"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              })}
            </tbody>
          </table>
        </div>
      </AdminLayout>
      <AddProductModal openModal={openAddProductModal} setOpenModal={setOpenAddProductModal} categories={selectCategory} />
      <AddCategoryModal openModal={openAddCategoryModal} setOpenModal={setOpenAddCategoryModal} />
      <EditProductModal rowData={productEditData} setRowData={setProductEditData} openModal={openEditProductModal} setOpenModal={setOpenEditProductModal} categories={selectCategory} />
      <EditCategoryModal rowData={categoryEditData} setRowData={setCategoryEditData} openModal={openEditCategoryModal} setOpenModal={setOpenEditCategoryModal} />
    </>
  );
}