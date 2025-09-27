export function FormatCurrency(amount) {
    const formattedCurrency = (Math.round(amount)/100).toFixed(2);
    return formattedCurrency;
}