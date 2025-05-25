export function calculateAmount(amount) {
    const tax = amount * 2 / 100;
    return Math.ceil((amount + tax) / 100) * 100;
}

export default {calculateAmount};