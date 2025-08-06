import { Component, OnInit } from '@angular/core';
import { Iproducts } from '../../models/products';
import { ProductService } from '../../services/products.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
products:Iproducts[]=[]
  constructor(private _productService:ProductService) { }

  ngOnInit(): void {
   this. getAllProducts()
  }
  getAllProducts(){
    this._productService.fetchAllProducts()
    .subscribe({
      next:(data)=>{
        this.products=data
      },
      error:(err)=>{
        console.log('error')
      }
    })

  }


}
