import axios from "axios";

const JSON_SERVER_URL = process.env.JSON_SERVER_URL || "http://localhost:3001";

export const jsonServerApi = axios.create({
  baseURL: JSON_SERVER_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface ObjectItem {
  id?: number;
  description: string;
  quantity: number;
  originDescription: string;
  createdAt?: string;
}

export const objectsApi = {
  getAll: () => jsonServerApi.get<ObjectItem[]>("/objects"),
  getById: (id: number) => jsonServerApi.get<ObjectItem>(`/objects/${id}`),
  create: (data: Omit<ObjectItem, "id" | "createdAt">) =>
    jsonServerApi.post<ObjectItem>("/objects", {
      ...data,
      createdAt: new Date().toISOString(),
    }),
  update: (id: number, data: Partial<ObjectItem>) =>
    jsonServerApi.put<ObjectItem>(`/objects/${id}`, data),
  delete: (id: number) => jsonServerApi.delete(`/objects/${id}`),
};
