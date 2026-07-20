import { CircularProgress, Typography } from '@mui/material/CircularProgress';
import { Typography } from '@mui/material/Typography';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios'
import React from 'react'
import  useCategories from "../../hooks/useCategories";
import { reach } from 'yup';

export default function Categories() {

const {data,isLoading,isError,erorr} = useCategories()
   
if(isLoading) return <CircularProgress/>
if(isError) return <Typography color="red">{erorr}</Typography>
return(
    <div>
        {data.response.map( (category)=><Box> <Typography>{category.name}</Typography> </Box> )}
        )
    </div>
)}