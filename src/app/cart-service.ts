import { computed, effect, Service, signal } from '@angular/core';
import { CartItem, Product } from './models/product.model';

@Service()
export class CartService {
   private  _carts = signal<CartItem[]>(JSON.parse(localStorage.getItem('cart') ?? '[]') );
   public carts = this._carts.asReadonly();
    cartTotal = computed(()=>  this._carts().reduce((sum,item)=> sum + item.qauntity,0));
    
     constructor(){
      effect(() => {
        if(this._carts().length > 0){
              localStorage.setItem('carts',JSON.stringify(this._carts()));
        }
      });
     }
    
    
      addToCart(product:Product){
      // is exist in cart? update quantity, else add to cart
      this._carts.update((carts)=> {
       const exist =  carts.find((ct)=> ct.id == product.id);
       if(exist){
        return carts.map((c)=> c.id == product.id ? {...c,qauntity: c.qauntity + 1} : c);
       }
       return [
          ...carts,
          { ...product, qauntity: 1 }
        ];
      });
    
    
     }
}
