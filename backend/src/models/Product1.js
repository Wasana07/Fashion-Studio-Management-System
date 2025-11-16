import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: String,

    unitPrice: {   // original price
        type: Number,
        required: true,
    },
    discount: {    // discount percentage
        type: Number,
        default: 0,
    },
    price: {       // final price after discount
        type: Number,
        required: true,
    },

    imageUrl: String,
    category: {
        type: String,
        required: true,
    },

    stock: {
        type: Number,
        default: 0,
    },

    colors: [
        {
            name: { type: String },   // e.g., Black, Blue
            sizes: [
                {
                    label: { type: String }, // e.g., S, M, L
                    quantity: { type: Number, default: 0 }
                }
            ]
        }
    ]
},
    { timestamps: true }
);

// Auto-calc price before saving
productSchema.pre("save", function (next) {
    if (this.unitPrice && this.discount) {
        this.price = this.unitPrice - (this.unitPrice * this.discount / 100);
    }
    next();
});

const Product1 = mongoose.model("Product1", productSchema,"products1");
export default Product1;
