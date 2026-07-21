
import axios from 'axios'
import React from 'react'
import { CircularProgress, Typography,Box } from '@mui/material'
import { Category } from '@mui/icons-material'
import useCategories from "../../hooks/useCategories";

export default function Categories() {
   
      const {data,isError,isLoading,error} = useCategories();
    if(isLoading) return <CircularProgress/>
    if (isError) return <Typography color="error">{error.message} </Typography>
  return (
    <div>
    {data.response.data.map ((Category) => (<Box>  
    <Typography>{Category.name}</Typography>  </Box>) 
)} 
    </div>
  )
}



