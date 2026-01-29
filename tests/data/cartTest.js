import { addToCart, cart,loadFromStorage, updateDeliveryOption,saveCart } from "../../data/cart.js"; 

describe('test suite: addToCart', () => {
  it('adds an existing product to the cart', () => {
    spyOn(localStorage,'setItem');

     spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([{
        productId:'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity:1,
        deliveryOption:'1'
      }]);
    });
    loadFromStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);  
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
  });

  it('adds a new product to the cart', () => {
    spyOn(localStorage,'setItem');

    spyOn(localStorage,'getItem').and.callFake(()=>{
      return JSON.stringify([]);
    });
    loadFromStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);  
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);

  });
  beforeEach(
      spyOn(localStorage,'setItem'));

   describe('making cart to stringify',()=>{
      spyOn(localStorage,'setItem');
    it('should save the cart to local storage',()=>{
      saveCart(cart);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify(cart));
    });

    it('check update recieved successfully',()=>{
      spyOn(localStorage,'setItem');
      addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
      saveCart(cart);
      expect(localStorage.setItem).toHaveBeenCalledWith('cart',JSON.stringify(cart));
    });
   });
});