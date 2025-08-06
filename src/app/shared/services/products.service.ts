import { Injectable } from "@angular/core";
import { Iproducts } from "../models/products";
import { Observable, of } from "rxjs";


@Injectable({
    providedIn:'root'
})
export class ProductService{
products:Array<Iproducts> = [
  {
    id: "1",
    name: "Laptop",
    role: "Electronics",
    status: "Available",
    return: "Yes"
  },
  {
    id: "2",
    name: "Desk Chair",
    role: "Furniture",
    status: "Out of Stock",
    return: "No"
  },
  {
    id: "3",
    name: "Bluetooth Speaker",
    role: "Electronics",
    status: "Available",
    return: "Yes"
  },
  {
    id: "4",
    name: "Notebook",
    role: "Stationery",
    status: "Available",
    return: "Yes"
  },
  {
    id: "5",
    name: "Water Bottle",
    role: "Accessories",
    status: "Out of Stock",
    return: "No"
  }
];

fetchAllProducts():Observable<Iproducts[]>{
    return of(this.products)
}
fetchAllUserDetails(id:string):Observable<Iproducts>{
let productobj=this.products.find(product=>product.id===id) as Iproducts
return of(productobj)
}
addproduct(productobj:Iproducts){
this.products.push(productobj)
}

updateproduct(productobj:Iproducts){
  let getindex=this.products.findIndex(product=>product.id===productobj.id) 
  this.products[getindex]=productobj
}
productRemove(productobj:Iproducts){
  let getindex=this.products.findIndex(product=>product.id===productobj.id)
  this.products.splice(getindex,1)
}


}