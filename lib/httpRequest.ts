import { create } from "axios";

export const httpRequest = create({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL,
  withCredentials: true,
});
