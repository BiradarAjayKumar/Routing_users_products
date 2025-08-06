import { Component, OnInit } from '@angular/core';
import { Iproducts } from '../../models/products';
import { ProductService } from '../../services/products.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-products-details',
  templateUrl: './products-details.component.html',
  styleUrls: ['./products-details.component.scss']
})
export class ProductsDetailsComponent implements OnInit {
productInfo!:Iproducts
id!:string
  constructor(private _productService:ProductService,private _routes:ActivatedRoute, private router:Router) { }

  ngOnInit(): void {
    this.getAllProducts()
  }
  getAllProducts(){
   this.id= this._routes.snapshot.params['id']
    this._productService.fetchAllUserDetails(this.id)
    .subscribe({
      next:(data)=>{
        this.productInfo=data
      },
      error:(err)=>{
        console.log('error')
      }
    })
  }
  onRemove(){
  this._productService.productRemove(this.productInfo)
  this.router.navigate(['products'])
}


}
