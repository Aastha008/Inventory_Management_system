import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgFor, NgForOf } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { UserModel } from '../../Models/user';
import { Services } from '../../pages/Services/services';
import { Router } from '@angular/router'; 

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  user: UserModel = new UserModel();
  constructor(private service: Services,private router: Router) {}

  /*login(){
   this.service.PostMethod('/LoginUser',this.user).subscribe((res=>{
      console.log(res)
    }))
   }*/
  msg='';
  errmsg='';
  login() {
    try {
      this.service.PostMethod('/LoginUser', this.user).subscribe((res => {
        console.log(res)
        if (res.status == "ok") {
          this.msg=res.message;
          sessionStorage.setItem('token', res.result.token);
           sessionStorage.setItem('username', res.result.user.username);
          sessionStorage.setItem('email', res.result.user.email);
          sessionStorage.setItem('role', res.result.user.role);
          sessionStorage.setItem('userId', res.result.user.id);

          this.router.navigate(['pages/dashboard']);
          //route
        } else {
          this.errmsg=res.message;
        }
      }))
    } catch (error: any) {
      alert('Error')
    }
  }


}