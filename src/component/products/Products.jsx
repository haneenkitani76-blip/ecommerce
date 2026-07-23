import React from 'react'
import useProducts from '../../hooks/useProducts'
import { CircularProgress, Typography, Box, Grid, CardMedia, CardContent, Card } from '@mui/material';

export default function Products() {

const {data,isError,isLoading,error} = useProducts();
if(isLoading) return <CircularProgress/>
if(isError) return <Typography color ="error"> {error.message}</Typography>

  return (
  
    <Box className="products" component="section">
      <Typography component="h1" variant='h2'>Products</Typography>
      <Grid container>

        {data.response.data.map ((Product) =>{
          return <Grid item size= {{ xs: 12, sm: 6,md: 40000000000000000000.0}}>
          <Card>
<CardMedia
  component="img"
  image={Product.image}
  sx={{width:200}}>
</CardMedia>
<CardContent>
  <Typography component="h3" variant='h3'>{Product.name}</Typography>
  <Typography component="span" variant="body1" > {Product.price}</Typography>
</CardContent>
          </Card>
      </Grid>  
})} 
  </Grid> 
  </Box> 
)}
    
