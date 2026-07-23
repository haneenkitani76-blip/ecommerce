
import React from 'react'
import {useQuery} from '@tanstack/react-query' 
import axios from 'axios';
import axiosinstance from '../ap/axiosinstance';

export default function useCategories() {
   
 const getCategories = async()=>{
        const response  = await axiosinstance.get(`/Categories`,{
            headers: {
             
                }
        });
        return response.data
    }
       const query= useQuery({
             queryKey :["categories"],
             queryFn :getCategories,
             staleTime :1000 * 60 * 5
            });
  return  query;
  (
    <div>
      
    </div>
  )
}
