import React from 'react';
import { FaShoppingBag, FaShoppingCart } from 'react-icons/fa';
import DetailCard from '../../Components/Customer/Card/DetailCard';
import DetailTotalbar from '../../Components/Customer/Bar/DetailTotalbar';
import { route } from "ziggy-js";


const DetailPesanan = () => {
  return (
    <div className='py-8 px-14'>
        <div className='flex items-center gap-4'>
            <FaShoppingBag size={30}/>
            <h1 className='text-4xl font-bold'>Pesanan Anda</h1>
        </div>
        <div className='mt-14'>
            <DetailCard/>
            <DetailCard/>
        </div>
        <DetailTotalbar/>
    </div>
  )
}

export default DetailPesanan
