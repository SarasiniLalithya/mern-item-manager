import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5003/api"
});

export const createItem = (item) => API.post("/items", item);
export const getItems = () => API.get("/items");
