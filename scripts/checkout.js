import { renderOrderSummary } from "./checkout/order-summary.js";
import { renderPaymentSummary } from "./checkout/payment-summary.js";
import {products, loadProductsFetch} from '../data/products.js';
import { loadCarts } from '../data/cart.js';
// import '../data/cart-class.js';
// import '../data/practive-backend.js';

// new Promise((resolve) => {

async function loadPage(){
  try
  {
    await loadProductsFetch();

    const thisValue = await new Promise((resolve) => {
      loadCarts(() => {
        resolve('value1');
      })
    });
  }catch(error){
    console.error('Error loading the page', error);
  }

  renderOrderSummary();
  renderPaymentSummary();
}

loadPage().then(() => {
  console.log("All done");
});

// Promise.all([
//   loadProductsFetch(),
//   new Promise((resolve) => {
//     loadCarts(() => {
//       resolve();
//     })
//   })
// ]).then(() => {
//   renderOrderSummary();
//   renderPaymentSummary();
// });

// new Promise((resolve) => {
//   loadProducts(() => {
//     resolve();
//   })
// }).then(() => {
//   return new Promise((resolve) => {
//     loadCarts(() => {
//       resolve();
//     })
//   })
// }).then(() => {
//   renderOrderSummary();
//   renderPaymentSummary();
// })