import { Component,input } from '@angular/core';
import {CartItem} from '../models/product.model';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  cartTotal = input<number>(0);
  cartItems = input<CartItem[]>();
}
