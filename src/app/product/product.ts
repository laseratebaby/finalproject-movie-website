import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../api-service';
import { CardComponent } from "../card/card";

@Component({
  selector: 'app-product',
  imports: [CardComponent],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class product {
  products:any[]=[];
  constructor(private apiService:ApiService,private cdr:ChangeDetectorRef){}
  ngOnInit(){
    this.apiService.getproducts().subscribe((data:any) => {
    this.products=data;
    this.cdr.detectChanges();
  });
}
}
