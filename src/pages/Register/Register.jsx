import { Typography } from '@mui/material'
import React from 'react'
import Box from '@mui/material/Box'
import TextField from '@mui/material/TextField'
export default function Register() {
  return (
    <Box component="section" className="registerPage" >
      <Typography component="h1" variant='h2'>
Register
      </Typography>
      <Box component="form">
        <TextField fullWidth label="email" variant="outlined"/>
        <TextField fullWidth label="password" variant="outlined"/>
     <TextField fullWidth label="userName" variant="outlined"/>
      <TextField fullWidth label="fullName" variant="outlined"/>
       <TextField fullWidth label="phoneNumber " variant="outlined"/>
       <button variant="contained"type='submit'>
        Register
       </button>
      </Box>
    </Box>
  )
}         
