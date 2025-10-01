import axios from "axios";

const AxiosInstance = axios.create({
  baseURL: "https://dummyjson.com/",
});

AxiosInstance.interceptors.request.use(
  (request) => {
    const token = localStorage.getItem("token");
    if (token) {
      const user = JSON.parse(token);
      request.headers.credo = "React";
      request.headers.Authorization = `Bearer ${user.accessToken}`;
    }
    return request;
  },
  (err) => {
    console.log(err);
  }
);

export default AxiosInstance;
