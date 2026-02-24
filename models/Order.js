
import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema({
    // ইউজারের নাম, ফোন এবং ঠিকানা সরাসরি সেভ করার জন্য
    customer: {
        name: { type: String, required: true },
        phone: { type: String, required: true },
        address: { type: String, required: true }, // Object এর বদলে String দিলে সহজ হয়
    },
    products: [
        {
            id: { type: String, required: true },
            title: { type: String, required: true },
            quantity: { type: Number, required: true },
            price: { type: Number, required: true },
        },
    ],
    total: { type: Number, required: true },
    status: { type: String, default: "Pending" },
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model('Order', OrderSchema);