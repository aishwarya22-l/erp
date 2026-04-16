const BASE_URL = "http://localhost:5000/api";

const getUserHeaders = () => {
  const raw = localStorage.getItem("user");
  if (!raw) return {};

  const user = JSON.parse(raw);

  return {
    "Content-Type": "application/json",
    "x-user-id": user.id,
    "x-user-role": user.role,
    "x-user-name": user.name,
    "x-user-email": user.email,
  };
};
const parseResponse = async (response) => {
  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  if (!response.ok) {
    throw new Error(data?.error || data?.message || "Request failed");
  }
  return data;
};

export const loginUser = async (form) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  return parseResponse(res);
};

export const registerUser = async (form) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  return parseResponse(res);
};

export const logoutUser = async () => {
  const res = await fetch(`${BASE_URL}/auth/logout`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers() },
  });
  return parseResponse(res);
};
export const fetchDashboardSummary = async (headers) => {
  const res = await fetch(`${BASE_URL}/dashboard`, {
    headers,
  });

  if (!res.ok) throw new Error("Failed to fetch dashboard");

  return res.json();
};
export const fetchEmployees = async () => {
  const res = await fetch(`${BASE_URL}/employees`, {
    headers: getUserHeaders(),
  });

  return parseResponse(res);
};
export const createEmployee = async (data) => {
  const res = await fetch(`${BASE_URL}/employees`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};

export const deleteEmployee = async (id) => {
  const res = await fetch(`${BASE_URL}/employees/${id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
  });
  return parseResponse(res);
};

export const fetchVendors = async () => {
  const res = await fetch(`${BASE_URL}/vendors`, {
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
  });
  return parseResponse(res);
};

export const createVendor = async (data) => {
  const res = await fetch(`${BASE_URL}/vendors`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};

export const fetchInventory = async () => {
  const res = await fetch(`${BASE_URL}/inventory`, {
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
  });
  return parseResponse(res);
};

export const createInventoryItem = async (data) => {
  const res = await fetch(`${BASE_URL}/inventory`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};

export const fetchDepartments = async () => {
  const res = await fetch(`${BASE_URL}/departments`, {
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
  });
  return parseResponse(res);
};

export const createDepartment = async (data) => {
  const res = await fetch(`${BASE_URL}/departments`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};

export const fetchRoles = async () => {
  const res = await fetch(`${BASE_URL}/roles`, {
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
  });
  return parseResponse(res);
};

export const createRole = async (data) => {
  const res = await fetch(`${BASE_URL}/roles`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};

export const fetchOrders = async () => {
  const res = await fetch(`${BASE_URL}/orders`, {
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
  });
  return parseResponse(res);
};

export const createOrder = async (data) => {
  const res = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};

export const fetchTasks = async () => {
  const res = await fetch(`${BASE_URL}/tasks`, {
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
  });
  return parseResponse(res);
};

export const createTask = async (data) => {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};

export const fetchFinance = async () => {
  const res = await fetch(`${BASE_URL}/finance`, {
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
  });
  return parseResponse(res);
};

export const createFinanceRecord = async (data) => {
  const res = await fetch(`${BASE_URL}/finance`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...getUserHeaders() },
    body: JSON.stringify(data),
  });
  return parseResponse(res);
};
