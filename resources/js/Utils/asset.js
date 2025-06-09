import { usePage } from "@inertiajs/react";

/**
 * Generate a URL for an asset using the current window location
 * Similar to Laravel's asset() helper function
 * 
 * @param {string} path - The path to the asset (e.g., 'images/logo.png')
 * @returns {string} The complete URL to the asset
 * 
 * @example
 * // If your app is at http://localhost
 * asset('images/logo.png') // returns 'http://localhost/images/logo.png'
 * 
 * // Works with subdirectories too
 * // If your app is at http://localhost/myapp
 * asset('css/style.css') // returns 'http://localhost/myapp/css/style.css'
 */
export default function asset(path) {
    const { base_url } = usePage().props;
    
    const normalizedPath = path.startsWith('/') ? path.substring(1) : path;
    
    return `${base_url}/${normalizedPath}`;
}