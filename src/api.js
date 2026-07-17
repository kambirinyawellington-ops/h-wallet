const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';

export async function fetchFromBackend(endpoint, options = {}) {
  const { token, ...rest } = options;
  
  const headers = {
    'Content-Type': 'application/json',
    ...rest.headers,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  try {
    const response = await fetch(`${BACKEND_URL}${endpoint}`, {
      ...rest,
      headers,
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: response.statusText }));
      throw new Error(error.message || 'Request failed');
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
}

export async function initiateCheckout(amount, token) {
  return fetchFromBackend('/checkout', {
    method: 'POST',
    token,
    body: JSON.stringify({ amount }),
  });
}
