export const cart = [
    {
        
    }
];

export function addToCart(productId, productName){
  let found = false;
  cart.forEach((cartItem) => {
      if(cartItem.id === productId){
          found = true;
          cartItem.quantity += 1;
      }
  })
  if(!found){
      cart.push({
          id: productId,  
          name: productName,
          quantity: 1
      });
  }
}