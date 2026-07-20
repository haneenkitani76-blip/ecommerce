
import { useQuery } from "@tanstack/react-query";
import axios from "axios"
import React from "react";

export default function useCategories(){
    const getCategories = async()=>{
        const response= await axios.get(`${import.meta.env.VITE_BURL}/Categories`,{
    headers:{
        "Accepet-language":"en"
    }
});
return response.data;
}
const {data,isLoading,isError,erorr} = useQuery({
    queryKey:[`categories`],
    queryFn:getCategories,
    staleTime:1000 * 60 * 5 
})
return query;
    }
