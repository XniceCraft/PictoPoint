import ErrorMessage from '../ErrorMessage';

export default function InputFloating({ name, label, value, onChange, type = 'text', error = null, required = false, customId = null, className = '', ...args }) {
    return (
        <div className='mb-5'>
            <div className="relative">
                <input name={name} type={type} id={customId ? customId : `${name}-input`} className={`block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-blue-600 peer ${className}`} placeholder=" " required={required} aria-required={required} value={value} onChange={onChange} {...args}></input>
                <label htmlFor={customId ? customId : `${name}-input`} className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-blue-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto start-1">{label}</label>

            </div>
            {error && <ErrorMessage message={error} />}
        </div>
    );
}