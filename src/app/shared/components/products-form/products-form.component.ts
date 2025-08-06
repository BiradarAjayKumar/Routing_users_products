import { Component, OnInit } from '@angular/core';
import { Iproducts } from '../../models/products';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/products.service';
import { UuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-products-form',
  templateUrl: './products-form.component.html',
  styleUrls: ['./products-form.component.scss']
})
export class ProductsFormComponent implements OnInit {
isinEdit:boolean=false
id!:string
editproduct!:Iproducts
userForm!:FormGroup

  constructor(private _router:Router,private _routes:ActivatedRoute,
    private _productService:ProductService,private _uuidService:UuidService
  ) { }

  ngOnInit(): void {
    this.createproductForm()
    this.getproductparams()
  }
createproductForm(){
this.userForm=new FormGroup({
name:new FormControl(null,[Validators.required]),
status:new FormControl(null,[Validators.required]),
return:new FormControl(null,[Validators.required])
})
}
getproductparams(){
  this.id=this._routes.snapshot.params['id']
  if(this.id){
    this.isinEdit=true
  this._productService.fetchAllUserDetails(this.id)
  .subscribe({
    next:(data)=>{
      this.editproduct=data
      this.userForm.patchValue(this.editproduct)
    },
    error:(err)=>{
      console.log('error')
    }
  })
}
}
onAdd(){
  if(this.userForm.valid){
    let obj:Iproducts={
      ...this.userForm.value,id:this._uuidService.Uuid
    }
    this.userForm.reset()
    this._productService.addproduct(obj)
    this._router.navigate(['products'])
  }
}
onUpdate(){
  if(this.userForm.valid){
    let updatedproduct={...this.userForm.value,id:this.id}
    this.userForm.reset()
    this._productService.updateproduct(updatedproduct)
    this._router.navigate(['products'])
  }
}
}
