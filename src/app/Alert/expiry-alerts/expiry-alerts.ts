import { Component, OnInit } from '@angular/core';
import { Services } from '../../pages/Services/services';
import { Router } from '@angular/router';
import { NgFor,CommonModule } from '@angular/common';

@Component({
  selector: 'app-expiry-alerts',
  imports: [CommonModule],
  templateUrl: './expiry-alerts.html',
  styleUrl: './expiry-alerts.css'
})
export class ExpiryAlerts implements OnInit {
constructor(private service: Services,private router: Router) {}
  ngOnInit(): void {
    this.GetList()
  }

ExpiryList: any[] = [];

  GetList() {
  this.service.GetMethod('/ExpiryList').subscribe(
    (res: any) => {
      console.log(res);
      this.ExpiryList = res.result;
      if(res.status =='ok'){
         // alert('Expiry List printed successfully')
        }
    },
    (err) => {
      console.error('Error:', err);
      alert('Failed to fetch medicine list');
    }
  );
}
}
