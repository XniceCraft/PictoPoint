export function calculateAmount(amount) {
    const tax = amount * 2 / 100;
    return Math.ceil((amount + tax) / 1000) * 1000;
}

export default {calculateAmount};