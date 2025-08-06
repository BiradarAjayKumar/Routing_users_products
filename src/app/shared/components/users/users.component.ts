import { Component, OnInit } from '@angular/core';
import { Iusers } from '../../models/users';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss']
})
export class UsersComponent implements OnInit {
users:Iusers[]=[]
  constructor(private _userService:UsersService) { }

  ngOnInit(): void {
    this.getAllUsers()
  }
  getAllUsers(){
this._userService.fetchAllUsers()
.subscribe({
  next:(data)=>{
    this.users=data
  },
  error:(err)=>{
    console.log('error')
  }
})
  }


}
