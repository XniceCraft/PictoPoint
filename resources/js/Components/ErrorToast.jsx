import { usePage } from "@inertiajs/react";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function ErrorToast() {
    const { errors } = usePage().props;

    useEffect(() => {
        for (const [key, value] of Object.entries(errors)) {
            toast.error(value);
        }
    }, [errors]);
}