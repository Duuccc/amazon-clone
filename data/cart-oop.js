function Cart(localStorageKey){
    const cart = {
        cartItems: undefined,

        LoadFromLocalStorage(){
            this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));

            if(!this.cartItems){
                this.cartItems = [
                    {
                        id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                        name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
                        quantity: 2,
                        deliveryOptionId: '1'
                    },
                    {
                        id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
                        name: "Intermediate Size Basketball",
                        quantity: 1,
                        deliveryOptionId: '2'
                    }
                ]
            }
        },

        SaveToLocalStorage(){
            localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
        },

        AddToCart(productId, productName){
            let found = false;
            this.cartItems.forEach((cartItem) => {
                if(cartItem.id === productId){
                    found = true;
                    cartItem.quantity += 1;
                }
            })
            if(!found){
                this.cartItems.push({
                    id: productId,  
                    name: productName,
                    quantity: 1,
                    deliveryOptionId: '1'
                });
            }

            this.SaveToLocalStorage();
        },

        RemoveFromCart(productId){
            this.cartItems.forEach((cartItem, index) => {
                if(cartItem.id === productId){
                    this.cartItems.splice(index, 1);
                }
            })
            this.SaveToLocalStorage();
        },

        updateDeliveryOption(productId, deliveryOptionId){
            let matchingItem;
            this.cartItems.forEach((cartItem) => {
                if(cartItem.id === productId){
                    matchingItem = cartItem;
                }
            });

            matchingItem.deliveryOptionId = deliveryOptionId;

            this.SaveToLocalStorage();
        }
    }

    return cart;
}

const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');

cart.LoadFromLocalStorage();
businessCart.LoadFromLocalStorage();

console.log()

// if(!cart){
//     cart=[
//         {
//             id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
//             name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
//             quantity: 2,
//             deliveryOptionId: '1'
//         },
//         {
//             id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
//             name: "Intermediate Size Basketball",
//             quantity: 1,
//             deliveryOptionId: '2'
//         }
//     ];
// }

// function SaveToLocalStorage(){
//     localStorage.setItem('cart', JSON.stringify(cart));
// }

// export function addToCart(productId, productName){
//   let found = false;
//   cart.forEach((cartItem) => {
//       if(cartItem.id === productId){
//           found = true;
//           cartItem.quantity += 1;
//       }
//   })
//   if(!found){
//       cart.push({
//           id: productId,  
//           name: productName,
//           quantity: 1,
//           deliveryOptionId: '1'
//       });
//   }
//   SaveToLocalStorage();
// }

// export function RemoveFromCart(productId){
//     cart.forEach((cartItem, index) => {
//         if(cartItem.id === productId){
//             cart.splice(index, 1);
//         }
//     })
//     SaveToLocalStorage();
// }

// export function updateDeliveryOption(productId, deliveryOptionId){
//     let matchingItem;
//     cart.forEach((cartItem) => {
//         if(cartItem.id === productId){
//             matchingItem = cartItem;
//         }
//     });

//     matchingItem.deliveryOptionId = deliveryOptionId;

//     SaveToLocalStorage();
// }
