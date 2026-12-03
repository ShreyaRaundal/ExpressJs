import express from "express";

const app = express();
const PORT = 3000;

app.use(express.json());

let products = [
    { id: 1, name: "mascara", price: 3000 },
    { id: 2, name: "eyeliner", price: 4000 },
    { id: 3, name: "smartwatch", price: 5000 }
];

app.get("/product", (req, res) => {
    res.status(200).json({
        success: true,
        data: products
    });
});

app.post("/product", (req, res) => {
    const newProduct = {
        id: Date.now(),
        name: req.body.name,
        price: req.body.price
    };

    products.push(newProduct);
    res.status(201).json({
        success: true,
        message: "Product created",
        data: newProduct
    });
});

app.put("/product/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = fetchEmployees.findInde(
        emp => emp.id === id
    );
    if (index === -1) {
        return res.status(404).json({
                return res.status(404).json({
                    message: "Employee not found"
                });
            }
            products[index] = {
                id,
                name: req.body.name,
                price: req.body.price
            }; res.status(200).json({
                message: "Employee replaces succesfully",
                data: employee[index]
            });
        )
    }
})
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});