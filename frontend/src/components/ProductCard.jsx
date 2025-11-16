// import React from "react";
// import api from "../lib/axios";
// import toast from "react-hot-toast";

// const ProductCard = ({ product, userId, refreshCart }) => {
//   const addToCart = async () => {
//     try {
//       await api.post(`/carts/${userId}/items`, {
//         productId: product._id,
//         quantity: 1,
//         price: product.price,
//       });
//       toast.success(`${product.name} added to cart`);
      
//     } catch (error) {
//       console.error(error.response || error);
//       toast.error("Failed to add to cart");
//     }
//   };

//   return (
//     <div className="bg-base-200 p-4 rounded shadow text-white">
//       <img
//         src={product.imageUrl}
//         alt={product.name}
//         className="w-full h-48 object-cover rounded"
//       />
//       <h2 className="text-xl font-semibold mt-2">{product.name}</h2>
//       <p className="text-sm text-gray-300">{product.description}</p>
//       <p className="mt-2 font-bold text-primary">Rs. {product.price}</p>
//       <button
//         className="btn btn-primary mt-4 w-full"
//         onClick={addToCart}
//       >
//         Add to Cart
//       </button>
//     </div>
//   );
// };

// export default ProductCard;
