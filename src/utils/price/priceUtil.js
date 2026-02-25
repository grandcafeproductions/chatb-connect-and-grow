export function formatToINR(value) {
  if (isNaN(value)) {
    return "Invalid Number";
  }

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatAmountByCurrency(
  amount,
  currencyData = null,
  options = {}
) {
  if (isNaN(amount)) {
    return "Invalid Number";
  }

  // Default currency fallback (Indian Rupee)
  const defaultCurrency = {
    code: "INR",
    name: "Indian Rupee",
    symbol: "₹",
    defaultFormat: "en-IN",
  };

  // Use provided currency data or fallback to INR
  const currency =
    currencyData && currencyData?.code
      ? currencyData || defaultCurrency
      : defaultCurrency;

  // Get format from options, currency data, or use default
  const format = options.numberFormat || currency?.defaultFormat || "en-US";

  // Get fraction digits from options or default to 2
  const fractionDigits =
    options.fractionDigits !== undefined ? options.fractionDigits : 2;

  try {
    return new Intl.NumberFormat(format, {
      style: "currency",
      currency: currency?.code,
      minimumFractionDigits: fractionDigits,
      maximumFractionDigits: fractionDigits,
    }).format(amount);
  } catch (error) {
    console.warn(
      `Currency format failed for ${currency?.code}, using fallback:`,
      error
    );

    // Fallback formatting
    try {
      const formattedNumber = amount.toLocaleString(format, {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      });

      // Return with symbol
      return `${currency?.symbol}${formattedNumber}`;
    } catch (fallbackError) {
      // Ultimate fallback
      const formattedNumber = amount.toLocaleString("en-IN", {
        minimumFractionDigits: fractionDigits,
        maximumFractionDigits: fractionDigits,
      });
      return `${defaultCurrency.symbol}${formattedNumber}`;
    }
  }
}
