import {cart, RemoveFromCart, updateDeliveryOption} from "../../data/cart.js";
import {products} from "../../data/products.js";
import { FormatCurrency } from "../utils/money.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { deliveryOption, getDeliveryOption } from "../../data/delivery-option.js";
import { renderPaymentSummary } from "./payment-summary.js";


const today = dayjs();
const deliveryDate = today.add(7, 'days');
console.log(deliveryDate.format('MMMM D'));

export function renderOrderSummary(){
    let cartSummaryHTML = '';
    cart.forEach((cartItem) => {
        const productId = cartItem.id;
        let matchingProduct;
        
        products.forEach((product) => {
            if(product.id === productId){
                matchingProduct = product;
            }
        })

        const deliveryOptionId = cartItem.deliveryOptionId;
        let deliveryOptions = getDeliveryOption(deliveryOptionId);

        const today = dayjs();
        const deliveryDate = today.add(deliveryOptions.deliveryDays, 'days');
        const dateString = deliveryDate.format('dddd, MMMM D');

        cartSummaryHTML +=
        `
        <div class="cart-item-container js-cart-item-container-${productId}">
            <div class="delivery-date">
                Delivery date: ${dateString}
            </div>

            <div class="cart-item-details-grid">
                <img class="product-image"
                src="${matchingProduct.image}">

                <div class="cart-item-details">
                <div class="product-name">
                    ${matchingProduct.name}
                </div>
                <div class="product-price">
                    $${FormatCurrency(matchingProduct.priceCents)}
                </div>
                <div class="product-quantity">
                    <span>
                    Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                    </span>
                    <span class="js-update-link update-quantity-link link-primary"
                    data-product-id="${productId}">
                    Update
                    </span>
                    <span class="js-delete-link delete-quantity-link link-primary"
                    data-product-id="${productId}">
                    Delete
                    </span>
                </div>
                </div>

                <div class="delivery-options">
                <div class="delivery-options-title">
                    Choose a delivery option:
                </div>
                ${deliveryOptionHTML(productId, cartItem)}
                </div>
            </div>
            </div>
    `
    });

    function deliveryOptionHTML(productId, cartItem) {
        let html = '';
        deliveryOption.forEach((option) => {
            const today = dayjs();
            const deliveryDate = today.add(option.deliveryDays, 'days');
            const dateString = deliveryDate.format('dddd, MMMM D');

            const priceString = option.priceCents === 0 ? 'FREE Shipping' : `$${(option.priceCents / 100).toFixed(2)} - Shipping`;

            const isChecked = cartItem.deliveryOptionId === option.id ? 'checked' : '';

            html +=
            `<div class="delivery-option js-delivery-option"
            data-product-id="${productId}"
            data-delivery-option-id="${option.id}">
                <input type="radio"
                ${isChecked}
                class="delivery-option-input"
                name="delivery-option-${productId}">
                <div>
                <div class="delivery-option-date">
                    ${dateString}
                </div>
                <div class="delivery-option-price">
                    ${priceString}
                </div>
                </div>
            </div>`
        })
        return html;
    }


    console.log(cartSummaryHTML);

    document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;
    document.querySelectorAll('.js-delete-link').forEach((link, index) => {
        link.addEventListener('click', () => {
            const productId = link.dataset.productId;
            RemoveFromCart(productId);
            document.querySelector(`.js-cart-item-container-${productId}`).remove();
            renderPaymentSummary();
        })
    });

    document.querySelectorAll('.js-delivery-option').forEach((element) => {
        element.addEventListener('click', (event) => {
            const productId = element.dataset.productId;
            const deliveryOptionId = element.dataset.deliveryOptionId;
            updateDeliveryOption(productId, deliveryOptionId);
            renderOrderSummary();
            renderPaymentSummary();
        })
    })
}
