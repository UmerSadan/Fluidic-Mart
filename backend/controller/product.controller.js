import Product  from "../model/Product.model.js";
import mongoose from "mongoose";

export const getProducts = async (req,res) => {       // READING
    try {
        const products = await Product.find({});
        res.status(200).json({success: true, data: products});
    } catch (error) {
        console.log("error in fetching data:", error.message);
        res.status(500).json({success: false, message: "Server Error"});
    }
}

export const createProducts = async (req,res) => {              // CREATING
    const product = req.body; // usee will sned this data
    if (!product.name || !product.price || !product.image ){
        return res.status(400).json ({success: false, message: "Please provide all the credentials."});
    }

    const newProduct = new Product (product);

    try {
        await newProduct.save();
        res.status (201).json ({success:true , data: newProduct});

    } catch (error) {
        console.log ("Error in create Product", error.message);
        res.status(500).json ({success: false, message: "Server Error"});

    }
}

export const updateProducts = async (req,res) => {
    const {id} = req.params;
    const product = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json ({success: false, message: "Product invalid id"})
    }

    try {
        const updatedProduct = await Product.findByIdAndUpdate(id, product, { new:true });
        res.status(200).json ({success : true, data: updatedProduct});
    } catch (error) {
        //console.log("Data not updated yet");
        res.status(500).json ({success: false, message: "Error Updation "});
    }
} 

export const deleteProducts = async (req, res) => {      // DESTROYING
    const {id} = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(404).json ({success: false, message: "Product invalid id"})
    }

    
    //console.log("id", id);
    try {
        await Product.findByIdAndDelete(id);
        res.status(200).json({status: true, message: "Product Deleted"});
    } catch (error) {
        console.log("error in deletting data:", error.message);
        res.status(500).json({success: false, message: "Server Error" })
    }
}