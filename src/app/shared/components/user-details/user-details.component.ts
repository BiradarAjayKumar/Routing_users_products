import { Component, OnInit } from '@angular/core';
import { Iusers } from '../../models/users';
import { UsersService } from '../../services/users.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.scss']
})
export class UserDetailsComponent implements OnInit {
userInfo!:Iusers
id!:string
  constructor(private _userService:UsersService,private _routes:ActivatedRoute,
    private _router:Router
  ) { }

  ngOnInit(): void {
this.id=this._routes.snapshot.params['id']
if(this.id){
this._userService.fetchUserDetails(this.id)
.subscribe({
  next:(data)=>{
    this.userInfo=data
  },
  error:(err)=>{
    console.log("error")
  }
})
  }
}
onRemove(){
  this._userService.userRemove(this.userInfo)
  this._router.navigate(['users'])
}

}
