import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    items: [{
        productId:{
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product1',
            required: true,
        },
         quantity: { 
            type: Number, 
            required: true 
        },
        price: { 
            type: Number, 
            required: true 
        },
        color: String,
        size: String,
        discount: { 
            type: Number, 
            required: true 
        },

    }],
    totalAmount: { 
        type: Number, 
        required: true 
    },
    subTotalAmount: { 
        type: Number, 
        required: true 
    },
    couponCode: String,
},
    { timestamps: true }//createdAt,updatesAt
);

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;