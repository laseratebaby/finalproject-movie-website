import { Routes } from '@angular/router';
import { Home } from './home/home';
import { concat } from 'rxjs';
import { Contact } from './contact/contact';
import { product } from './product/product';
import { Productdetails } from './productdetails1/productdetails';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'contact',component:Contact},
    {path:'products',component:product},
    {path:'product/:id',component:Productdetails}
];
