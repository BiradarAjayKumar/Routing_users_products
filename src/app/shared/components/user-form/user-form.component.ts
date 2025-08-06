import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Iusers } from '../../models/users';
import { UsersService } from '../../services/users.service';
import { UuidService } from '../../services/uuid.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {
isInedit:boolean=false
id!:string
userForm!:FormGroup
edituser!:Iusers
  constructor(private _userService:UsersService,private _uuidService:UuidService,
    private _router:Router,private _routes:ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.createuserForm()
    this.getUserParams()
  }
  createuserForm(){
    this.userForm=new FormGroup({
      name:new FormControl(null,[Validators.required]),
      role:new FormControl(null,[Validators.required])
    })

  }
  onAdd(){
    if(this.userForm.valid){
      let obj:Iusers={
        ...this.userForm.value,id:this._uuidService.Uuid
      }
      this.userForm.reset()
      this._userService.adduser(obj)
      this._router.navigate(['users'])

    }

  }
  onupdate(){
    if(this.userForm.valid){
      let updateduser={
        ...this.userForm.value,id:this.id
      }
      this.userForm.reset()
      this._userService.updateuser(updateduser)
      this._router.navigate(['users'])
    }
  }
getUserParams(){
  this.id=this._routes.snapshot.params['id']
  if(this.id){
    this.isInedit=true
    this._userService.fetchUserDetails(this.id)
    .subscribe({
      next:(data)=>{
        this.edituser=data
        this.userForm.patchValue(this.edituser)
      },
      error:(err)=>{
        console.log("error")
      }
    })
  }
}

}
