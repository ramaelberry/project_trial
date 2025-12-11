// api.js - frontend helper for talking to the Node backend

const API_BASE_URL = "http://localhost:3000/api";

export function getAuthToken() {
  return localStorage.getItem("token") || null;
}

function buildHeaders(withAuth = false) {
  const headers = {
    "Content-Type": "application/json"
  };

  if (withAuth) {
    const token = getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return headers;
}

export async function loginApi(email, password) {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: buildHeaders(false),
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Login failed");
  }

  return { user: data.user, token: data.token };
}

export async function createOrderApi(orderPayload) {
  const res = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: buildHeaders(true),
    body: JSON.stringify(orderPayload)
  });

  const data = await res.json();
  
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Create order failed");
  }

  return { orderId: data.orderId };
}

export async function getMyOrdersApi() {
  const res = await fetch(`${API_BASE_URL}/orders`, {
    method: "GET",
    headers: buildHeaders(true)
  });

  const data = await res.json();
  
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch orders");
  }

  return { orders: data.orders || [] };
}

export async function getOrderByIdApi(orderId) {
  const res = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
    method: "GET",
    headers: buildHeaders(true)
  });

  const data = await res.json();
  
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch order");
  }

  return { order: data.order };
}
