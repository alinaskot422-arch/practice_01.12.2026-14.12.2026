export const getActualPrice = (product) => product.discont_price || product.price;
export const hasDiscount = (product) => Boolean(product.discont_price);
export const getDiscountPercent = (product) =>
  Math.round(100 - (product.discont_price / product.price) * 100);
export const formatPrice = (value) => '$' + Number(value.toFixed(2));
