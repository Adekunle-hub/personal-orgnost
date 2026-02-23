import api from "../api";

export const registerUser = async (data: {
  name: string;
  email: string;
  password: string;
  companyName: string;
  city: string;
  state: string;
  country: string;
}) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

export const loginUser = async (data: { email: string; password: string }) => {
  const res = await api.post("/auth/login", data);
  return res.data;
  console.log("log in  trigger");
};

export const createSuperAdmin = async (data: {
  name: string;
  email: string;
  password: string;
  secretKey: string;
}) => {
  const res = await api.post("/auth/super_admin", data);
  return res.data;
};

export const getMe = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};

export const logoutUser = async () => {
  const res = await api.post("/auth/logout");
  return res.data;
};

export const getAllUsers = async () => {
  const res = await api.get("/auth");
  return res.data;
};

export const getUnassignedUsers = async () => {
  const res = await api.get("/auth/unassigned");
  return res.data;
};

export const assignUserRole = async (data: {
  userId: string;
  companyId: string;
  role: string;
}) => {
  const res = await api.post("/auth/assign", data);
  return res.data;
};

export const changeUserRole = async (userId: string, role: string) => {
  const res = await api.patch(`/auth/${userId}/role`, { role });
  return res.data;
};

export const removeUserFromCompany = async (userId: string) => {
  const res = await api.delete(`/auth/${userId}/company`);
  return res.data;
};

export const makeCompanyAdmin = async (data: {
  userId: string;
  companyId: string;
}) => {
  const res = await api.post("/auth/make-admin", data);
  return res.data;
};
