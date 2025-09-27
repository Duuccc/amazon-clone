class Cart{
    cartItems;
    #localStorageKey;

    constructor(localStorageKey){
        this.#localStorageKey = localStorageKey;
        this.#LoadFromLocalStorage();
    }

    #LoadFromLocalStorage(){
        this.cartItems = JSON.parse(localStorage.getItem(this.localStorageKey));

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
    }

    SaveToLocalStorage(){
        localStorage.setItem(this.localStorageKey, JSON.stringify(this.cartItems));
    }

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
    }

    RemoveFromCart(productId){
            this.cartItems.forEach((cartItem, index) => {
                if(cartItem.id === productId){
                    this.cartItems.splice(index, 1);
                }
            })
            this.SaveToLocalStorage();
        }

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

const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');

