import mongoose from "mongoose";
import cors from "cors";
import express from "express";
import dotenv from "dotenv";

const app= express();

app.get("/peliculas", (req, res)=>{
    res.send("Estas son las peliculas disponibles")
})

app.get("/dulceria", (req, res)=>{
    res.send("Aqui se mostraran los productos de dulceria")
})


app.get("/dashboard", (req, res)=>{
    res.send("Bienvenido al dashboard")
})

app.get("/productos", (req, res)=>{
    res.send("Aqui se mostraran los productos disponibles")
})

app.get("/productos/id", (req, res)=>{
    res.send("Aqui se mostrara el producto con el id especificado")
})

app.get("/ventas", (req, res)=>{
    res.send("Aqui se mostraran las ventas realizadas")
})

app.get("/usuarios", (req, res)=>{
    res.send("Aqui se mostraran los usuarios registrados")
})

app.get("/reportes/ventas", (req, res)=>{
    res.send("Aqui se mostraran los reportes de ventas")
})

app.get("/actualizar/productos", (req, res)=>{
    res.send("Aqui se podran actualizar los productos disponibles")
})

app.get("/eliminar/productos", (req, res)=>{
    res.send("Aqui se podran eliminar los productos disponibles")
})

app.get("crear/productos", (req, res)=>{
    res.send("Aqui se podran crear los productos disponibles")
})

app.get("/mostrar/productos", (req, res)=>{
    res.send("Aqui se podran mostrar los productos disponibles")
})  

app.get("/obtenerdatos/productos", (req, res)=>{  
     res.send("Aqui se podran obtener los datos de los productos disponibles") 
}) 


app.listen(4000, ()=>{
    console.log("Servidor corriendo en el puerto 4000")
})


