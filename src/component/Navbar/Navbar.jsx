import React from 'react';
import { Link } from 'react-router-dom';
export default function Navbar(){
    return(
        <nav>
            <Link to="/">Home</Link>
            <Link to="/Products">Products</Link>
            <Link to="/Cart">Cart</Link>
            <Link to="/Login">Login</Link>
            <Link to="/Register">Register</Link>
        </nav>
    )
}