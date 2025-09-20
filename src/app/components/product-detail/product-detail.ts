import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail {

  productId:any;

  constructor(private activatedRoute: ActivatedRoute) 
  {
    
  }

  ngOnInit() 
  {
    this.activatedRoute.params.subscribe({
      next: (value) => {
        console.log(value["id"]);
        this.productId=value["id"];
      }
    });
  }

}
