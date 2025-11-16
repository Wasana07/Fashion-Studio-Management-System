// import React from "react";
// import { useLocation } from "react-router-dom";

// const InvoiceView = () => {
//   const { state } = useLocation();
//   if (!state) return <p className="p-8 text-center">No invoice data provided.</p>;

//   const { transaction, items, userDetails } = state;
//   const { transactionId } = transaction || {};
//   const todayIso = new Date().toISOString().slice(0, 10);

//   const buyerName = userDetails?.name || 'Guest User';
//   const billingAddr = [
//     userDetails?.addressLine1,
//     userDetails?.addressLine2,
//     `${userDetails?.city || ''}${userDetails?.state ? ', ' + userDetails.state : ''}`.trim(),
//     userDetails?.country || 'Sri Lanka',
//   ].filter(Boolean).join(', ');

//   const currency = (n) => `LKR ${(Number(n) || 0).toFixed(2)}`;
//   const subtotal = (items || []).reduce((sum, it) => sum + (it.price || 0) * (it.quantity || 1), 0);

//   return (
//     <div className="max-w-4xl mx-auto p-8 bg-white text-black border shadow">
//       {/* Header */}
//       <div className="flex justify-between items-start mb-6">
//         <div>
//           <h1 className="text-2xl font-bold">Fashion Studio</h1>
//           <p>123 Galle Road, Colombo 03, Sri Lanka</p>
//           <p>Phone: +94 11 234 5678 | Email: support@fashionstudio.com</p>
//           <p>Website: www.fashionstudio.com | Hotline: 1999</p>
//         </div>
//         <div className="text-right bg-black text-white px-4 py-2 rounded">
//           <strong>SALES INVOICE</strong>
//         </div>
//       </div>

//       {/* Billing / Delivery */}
//       <div className="grid grid-cols-2 gap-4 mb-6">
//         <div>
//           <p><strong>Bill To:</strong> {buyerName}</p>
//           <p><strong>Billing Address:</strong> {billingAddr || '—'}</p>
//           <p><strong>Delivery Address:</strong> {billingAddr || '—'}</p>
//         </div>
//         <div>
//           <p><strong>Invoice No:</strong> {transactionId || 'N/A'}</p>
//           <p><strong>Invoice Date:</strong> {todayIso}</p>
//         </div>
//       </div>

//       {/* Items Table */}
//       <table className="w-full border-collapse border mb-6">
//         <thead>
//           <tr className="bg-yellow-500 text-white">
//             <th className="border px-2 py-1 text-left">Description</th>
//             <th className="border px-2 py-1 text-right">Quantity</th>
//             <th className="border px-2 py-1 text-right">Amount (LKR)</th>
//           </tr>
//         </thead>
//         <tbody>
//           {(items || []).map((it, idx) => {
//             const qty = it.quantity || 1;
//             const line = (it.price || 0) * qty;
//             const productName = it.name || it.productName || it.productId?.title || it.title || it.description || 'Item';
//             return (
//               <tr key={idx} className="border-b">
//                 <td className="border px-2 py-1">
//                   <strong>{productName}</strong>
//                   <div className="text-gray-600 text-sm italic">{it.category || ''}</div>
//                 </td>
//                 <td className="border px-2 py-1 text-right">{qty}</td>
//                 <td className="border px-2 py-1 text-right">{currency(line)}</td>
//               </tr>
//             );
//           })}
//         </tbody>
//         <tfoot>
//           <tr>
//             <td className="border px-2 py-1 font-bold text-right" colSpan={2}>Subtotal:</td>
//             <td className="border px-2 py-1 text-right font-bold">{currency(subtotal)}</td>
//           </tr>
//           <tr>
//             <td className="border px-2 py-1 font-bold text-right" colSpan={2}>Grand Total:</td>
//             <td className="border px-2 py-1 text-right font-bold">{currency(subtotal)}</td>
//           </tr>
//         </tfoot>
//       </table>

//       {/* Footer */}
//       <div className="text-center text-gray-600 text-sm">
//         <p>Thank you for shopping with Fashion Studio!</p>
//         <p>For any inquiries, please contact:</p>
//         <p>Email: support@fashionstudio.com | Phone: +94 11 234 5678 | Hotline: 1999</p>
//         <p>Business Hours: Monday - Saturday, 10:00 AM - 8:00 PM</p>
//       </div>
//     </div>
//   );
// };

// export default InvoiceView;
