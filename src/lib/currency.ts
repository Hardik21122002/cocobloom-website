export const formatCurrency = (amount: number, currency: string = 'INR'): string => {
  if (currency.toUpperCase() === 'INR') {
    return `₹${amount.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount);
};

export const formatPrice = (price: number): string => {
  return formatCurrency(price, 'INR');
};
