import { Component,input } from '@angular/core';
@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  cartTotal = input(0);
}
