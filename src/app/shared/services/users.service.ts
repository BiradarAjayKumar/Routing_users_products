import { Injectable } from "@angular/core";
import { Iusers } from "../models/users";
import { Observable, of } from "rxjs";

@Injectable({
    providedIn:'root'
})
export class UsersService{
users:Array<Iusers> = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Admin",
    age: 28
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    role: "User",
    age: 34
  },
  {
    id: "3",
    name: "Charlie Brown",
    email: "charlie@example.com",
    role: "Moderator",
    age: 25
  }
];
fetchAllUsers():Observable<Iusers[]>{
return of(this.users)
}
fetchUserDetails(id:string):Observable<Iusers>{
  let userobj=this.users.find(user=>user.id===id)as Iusers
  return of(userobj)
}
adduser(userobj:Iusers){
this.users.push(userobj)
}
updateuser(userobj:Iusers){
  let getindex=this.users.findIndex(user=>user.id===userobj.id) 
  this.users[getindex]=userobj
}
userRemove(userobj:Iusers){
  let getindex=this.users.findIndex(user=>user.id===userobj.id)
  this.users.splice(getindex,1)
}


}