import { Head, useForm } from '@inertiajs/react'
import InputFloating from '../../../Components/Form/InputFloating';
import { route } from 'ziggy-js';

export default function Login() {
    const { data, setData, post, errors, setError } = useForm({
        username: '',
        password: '',
        remember: false,
    });

    function handleChange(e) {
        const key = e.target.name;
        const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setData(values => ({
            ...values,
            [key]: value,
        }));
    }

    function submit(e) {
        e.preventDefault()

        if (!data.username.trim().length) {
            setError('username', 'Nama pengguna tidak boleh kosong');
            return;
        }

        if (!data.password.trim().length) {
            setError('password', 'Kata sandi tidak boleh kosong');
            return;
        }

        post(route('cashier.auth.login'));
    }

    return (
        <>
            <Head>
                <title>Login - Kasir</title>
            </Head>

            <main className="max-w-96 mx-auto mt-24 bg-white rounded-lg shadow border">
                <h1 className="border-b px-8 py-6 font-medium">Login Kasir</h1>
                <form onSubmit={submit} className='p-8'>
                    <InputFloating name="username" label="Nama Pengguna" required={true} value={data.username} onChange={handleChange} error={errors.username} />
                    <InputFloating name="password" label="Kata Sandi" type="password" required={true} value={data.password} onChange={handleChange} error={errors.password} />
                    <div className="flex items-center mb-5">
                        <input id="remember-checkbox" type="checkbox" value={data.remember} onChange={handleChange} className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 focus:ring-2"></input>
                        <label htmlFor="remember-checkbox" className="ms-2 text-xs font-medium text-gray-900">Ingat saya</label>
                    </div>
                    <button className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 focus:outline-none">Login</button>
                </form>
            </main>
        </>
    );
}