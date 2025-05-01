export default function ErrorMessage({message = null}) {
    return message ? <p className="block w-full text-red-600 py-2 mt-2 text-sm">{message}</p> : <></>;
}