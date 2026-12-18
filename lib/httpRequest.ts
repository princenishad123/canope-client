import { create } from "axios";

export const httpRequest = create({
  baseURL: "https://canope-server.onrender.com",
  withCredentials: true,
});
