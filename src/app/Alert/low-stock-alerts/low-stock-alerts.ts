import { Component } from '@angular/core';
import { Services } from '../../pages/Services/services';
import { Router } from '@angular/router';
import { NgFor,CommonModule } from '@angular/common';

@Component({
  selector: 'app-low-stock-alerts',
  imports: [CommonModule],
  templateUrl: './low-stock-alerts.html',
  styleUrl: './low-stock-alerts.css'
})
export class LowStockAlerts {
constructor(private service: Services,private router: Router) {}
  ngOnInit(): void {
    this.GetList()
  }

LowStockList: any[] = [];

  GetList() {
  this.service.GetMethod('/GetLowStockList').subscribe(
    (res: any) => {
      console.log(res);
      this.LowStockList = res.result;
      if(res.status =='ok'){
          //alert('Expiry List printed successfully')
        }
    },
    (err) => {
      console.error('Error:', err);
      alert('Failed to fetch medicine list');
    }
  );
}
}
