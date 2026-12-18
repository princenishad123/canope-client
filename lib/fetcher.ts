import { httpRequest } from "./httpRequest";

export const fetcher = async (url: "string") => {
  const { data } = await httpRequest.get(url);
  return data;
};
