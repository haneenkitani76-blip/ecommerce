import React from 'react'
import useProducts from '../../hooks/useProducts'
import { CircularProgress, Typography } from '@mui/material';

export default function ProductDetails()  {
    const {id} = userParams();
    const {data,isError,isLoading,error}= useProducts(id);
    if ( isLoading) return <CircularProgress/>
    console.log(data);

  return (

   <Box>
    <Typography>{data.response.name}</Typography>
     <Typography>{data.response.description}</Typography>
   </Box>
  )
}
