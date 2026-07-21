import axios from "axios";

const axiosinstance = axios. create({
    baseURL: `${import.meta.env.VITE_BURL}`,
    headers: {
"Accept-Language": "en",
    },

});
export default  axiosinstance ;