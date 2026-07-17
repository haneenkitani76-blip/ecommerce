import { Typography } from '@mui/material'
import React from 'react'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import { Margin, Password } from '@mui/icons-material'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { registerSchema } from '../../validations/RegisterSchemas'
import { useState } from 'react'

export default function Register() {

  const [serverErrors,setServerEorrors]=useState([]);
  const {register,handleSubmit,formState:{errors,isSubmitting}} =useForm(
    {
      resolver:yupResolver( registerSchema)
    }
  );
  const Registerform =async (data)=>{
    try{
      const response = await axios.post(
  `${import.meta.env.VITE_BURL}/auth/Account/Register`,data);
  console.log(response);
    }catch(err){
     setServerEorrors (err.response.data.errors)
    }};
  
  return (
    <Box component="section" className="registerPage" >
      <Typography component="h1" variant='h2'>
Register
      </Typography>
      {console.log(serverErrors)}
      {serverErrors?.length>0 ? serverErrors.map((error)=>
      <Typography color="error">{error}
      </Typography>) :''}
      <Box onSubmit={handleSubmit(Registerform)} component= "form" sx={{mt:10 ,display:"flex",flexDirection:"column",gap:2}}>
        <TextField fullWidth {...register("email")} label="email" variant="outlined"
        error={errors.email}
        helperText={errors.email?.message}/>
        <TextField fullWidth  {...register ("password")}label="password" variant="outlined"
        error={errors.password}
        helperText={errors.password?.message}/>
     <TextField fullWidth {...register("userName")}   label="userName" variant="outlined"
     error={errors.userName}
     helperText={errors.userName?.message}/>
      <TextField fullWidth  {...register("fullName")}  label="fullName" variant="outlined"  
      error={errors.fullName}
      helperText={errors.fullName?.message}/>
       <TextField fullWidth {...register("phoneNumber")}   label="phoneNumber " variant="outlined"
       error={errors.phonNumber}
       helperText={errors.phonNumber?.message}/>
       <button variant="contained"type='submit'>
        Register
       </button>
      </Box>
    </Box>
  )
}         
