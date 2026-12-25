
import axios from "axios";

export const http = () => {
  const instance = axios.create({
    baseURL: import.meta.env.VITE_ENDPOINT,
    withCredentials: true,
  });

  instance.interceptors.request.use(
    (config) => {
      if (config.data instanceof FormData) {
        // Let the browser/Axios set multipart Content-Type and boundary
        delete config.headers["Content-Type"];
        delete config.headers["content-type"];
      } else {
        config.headers["Content-Type"] = "application/json";
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  return instance;
};

export const fetcher = async (api) => {
  try {
    const httpReq = http();
    const { data } = await httpReq.get(api);
    return data;
  } catch (err) {
    console.error("API FETCH ERROR:", err.response?.data || err.message);
    return null;
  }
};

export const trimData = (obj) => {
  for (let key in obj) {
    if (typeof obj[key] === "string") {
      obj[key] = obj[key].trim();
    }
  }
  return obj;
};
