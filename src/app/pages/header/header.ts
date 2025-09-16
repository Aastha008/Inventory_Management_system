import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header {
  showDetails: boolean = false;
  userDetails: any = {};

  ngOnInit() {
    // Optional: preload on init
    this.userDetails = {
      username: sessionStorage.getItem('username'),
      email: sessionStorage.getItem('email'),
      role: sessionStorage.getItem('role'),
    };
  }

  toggleUserDetails() {
    this.showDetails = !this.showDetails;
    if (this.showDetails) {
      this.userDetails = {
        username: sessionStorage.getItem('username'),
        email: sessionStorage.getItem('email'),
        role: sessionStorage.getItem('role'),
      };
       console.log("User details:", this.userDetails);
    }
  }
  constructor(private router:Router){}
  logout() {
    sessionStorage.removeItem('token');
    this.router.navigate(['/auth/login']);
}
}
