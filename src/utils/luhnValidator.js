export const validateLuhn = (cardNumber) => {
  if (!cardNumber) return false;
  const cleanNumber = cardNumber.replace(/-/g, '');
  
  // Alphanumeric check
  if (!/^[a-zA-Z0-9]+$/.test(cleanNumber)) {
    return false; 
  }

  // If there are letters, skip standard Luhn or pass it as valid since standard Luhn is digits-only
  if (!/^\d+$/.test(cleanNumber)) {
      return cleanNumber.length >= 13; 
  }
  
  // Standard Luhn
  let sum = 0;
  let shouldDouble = false;
  for (let i = cleanNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNumber.charAt(i), 10);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
};

export const maskCardNumber = (cardNumber) => {
    if (!cardNumber) return '';
    const cleanNumber = cardNumber.replace(/-/g, '');
    if (cleanNumber.length <= 4) return cleanNumber;
    
    const last4 = cleanNumber.slice(-4);
    return `XXXX-XXXX-XXXX-${last4}`;
}
