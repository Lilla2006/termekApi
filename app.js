import express from "express"
import * as db from "./data/products.js"

const app = express()
app.use(express.json())

const PORT = 3311

app.get("/api/products/", (req, res) => {
    const products = db.getProducts()
    res.status(200).json(products)
})

app.get("/api/products/:id", (req, res) => {
    const id = +req.params.id
    if (!id) {
        res.status(404).json({message: "Product not found"})
    }
    const product = db.getProductById(id)
    res.status(200).json(product)
})

app.post("/api/products", (req, res) => {
    const {name, price, amount} = req.body
    if (!name || !price || !amount) {
        res.status(400).json({message: "Invalid credential"})
    }
    const newProduct = db.saveProduct(name, price, amount)
    const product = db.getProductById(newProduct.lastInsertRowid)
    res.status(201).json(product)
})

app.put("/api/products/:id", (req, res) => {
    const id = +req.params.id
    const product = db.getProductById(id)
    if(!product) {
        res.status(404).json({message: "Product not found"})
    }
    const {name, price, amount} = req.body
    db.updateProduct(id, name || product.name, price || product.price, amount || product.amount)
    const update = db.getProductById(id)
    res.status(200).json(update)
})

app.delete('/api/products/:id', (req, res) => {
    const id = +req.params.id
    const product = db.getProductById(id)
    if(!product) {
        res.status(404).json({message: "Product not found"})
    }
    db.deleteProduct(id)
    res.status(200).json({message: "Delete successful"})
})

app.listen(PORT, () => {
    console.log('Server runs')
})