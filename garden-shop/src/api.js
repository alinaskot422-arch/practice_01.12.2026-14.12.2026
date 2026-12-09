export const API_URL = 'http://localhost:3333';
export const getImageUrl = (path) => API_URL + path;

// GET-запросы

export const getCategories = async () => {
  const response = await fetch(API_URL + '/categories/all');
  return response.json();
};

export const getAllProducts = async () => {
  const response = await fetch(API_URL + '/products/all');
  return response.json();
};

export const getCategoryProducts = async (id) => {
  const response = await fetch(API_URL + '/categories/' + id);
  return response.json();
};

export const getProductById = async (id) => {
  const response = await fetch(API_URL + '/products/' + id);
  const data = await response.json();
  return data[0];
};

// POST-запросы

export const sendSaleRequest = async (formData) => {
  await fetch(API_URL + '/sale/send', {
    method: 'POST', 
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData), 
  });
};

export const sendOrder = async (orderData) => {
  await fetch(API_URL + '/order/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderData),
  });
};
