import { Typography } from '@mui/material'
import React from 'react'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
import { Margin } from '@mui/icons-material'
import { useForm } from 'react-hook-form'
import axios from 'axios'
export default function Register() {
  const {register,handleSubmit} =useForm();
  const Registerform =async (data)=>{
    try{
      const response = await axios.post(
  `${import.meta.env.VITE_BURL}/auth/Account/Register`,data);
  console.log(response);
    }catch(err){
      console.log(err)
    }};
  
  return (
    <Box component="section" className="registerPage" >
      <Typography component="h1" variant='h2'>
Register
      </Typography>
      <Box onSubmit={handleSubmit(Registerform)} component= "form" sx={{mt:10 ,display:"flex",flexDirection:"column",gap:2}}>
        <TextField fullWidth {...register("email")} label="email" variant="outlined"/>
        <TextField fullWidth  {...register ("password")}label="password" variant="outlined"/>
     <TextField fullWidth {...register("userName")}   label="userName" variant="outlined"/>
      <TextField fullWidth  {...register("fullName")}  label="fullName" variant="outlined"/>
       <TextField fullWidth {...register("phoneNumber")}   label="phoneNumber " variant="outlined"/>
       <button variant="contained"type='submit'>
        Register
       </button>
      </Box>
    </Box>
  )
}         
