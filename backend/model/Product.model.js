import mongoose from "mongoose";

// here each product have its name, and descrioption
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },

}, {
    timestamps: true  // when created and when updated
});      

const Product = mongoose.model ('Product', productSchema);
export default Product;