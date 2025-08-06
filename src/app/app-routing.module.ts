import { NgModule } from "@angular/core";
import { HomeComponent } from "./shared/components/home/home.component";
import {RouterModule, Routes } from "@angular/router";
import { UsersComponent } from "./shared/components/users/users.component";
import { ProductsComponent } from "./shared/components/products/products.component";
import { FairsComponent } from "./shared/components/fairs/fairs.component";
import { UserFormComponent } from "./shared/components/user-form/user-form.component";
import { UserDetailsComponent } from "./shared/components/user-details/user-details.component";
import { ProductsFormComponent } from "./shared/components/products-form/products-form.component";
import { ProductsDetailsComponent } from "./shared/components/products-details/products-details.component";

const routes:Routes=[
    {
        path:'home',
        component:HomeComponent
    },
    {

        path:'',
        redirectTo:'home',
        pathMatch:'full'
    },
    {
        path:'users',
        component:UsersComponent
    },
    {
        path:'users/adduser',
        component:UserFormComponent
    },
   {
        path:'users/:id/edit',
        component:UserFormComponent

    },
    {
        path:'users/:id',
        component:UserDetailsComponent

    },
    {
        path:'products',
        component:ProductsComponent
    },
    {
        path:'products/addproduct',
        component:ProductsFormComponent
    },
    {
        path:'products/:id/edit',
        component:ProductsFormComponent
    },
    {
        path:'products/:id',
        component:ProductsDetailsComponent

    },
    {
        path:'fairs',
        component:FairsComponent
    }

]

@NgModule({
    imports:[
        RouterModule.forRoot(routes)
    ],
    exports:[
        RouterModule
    ]
})
export class AppRoutingModule{

}