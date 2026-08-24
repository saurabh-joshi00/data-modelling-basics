import mongoose from "mongoose";

// Schema to track the order/item and its quantity
const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product'
    },
    quantity: {
        type: Number,
        default: 0,
        required: true
    }
});


// Main "Order" schema
const orderSchema = new mongoose.Schema({
    price: {
        type: Number,
        default: 0,
        required: true
    },
    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    items: {
        type: [orderItemSchema]
    },
    address: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['PENDING', 'CANCELLED', 'DELIVERED'],
        default: 'PENDING'
    }
}, { timestamps: true });

export const Order = mongoose.model('Order', orderSchema);