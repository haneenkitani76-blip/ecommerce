import { axios} from "axios";

const axiosinstance = axios. create({
    baseURL: `${import.meta.env.VITE_BURL}`,
    headers: {
"Accepet-Language": "en",
    },

}),
export default  axiosinstance;