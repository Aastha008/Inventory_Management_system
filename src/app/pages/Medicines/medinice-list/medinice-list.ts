import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Services } from '../../Services/services';
import { CommonModule, NgFor } from '@angular/common';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-medinice-list',
  standalone:true,
  imports: [CommonModule,ConfirmDialogModule,ToastModule],
  templateUrl: './medinice-list.html',
  styleUrl: './medinice-list.css',
  providers: [ConfirmationService, MessageService]
})
export class MedicineList implements OnInit{
constructor(private service: Services,private router: Router,private confirmationService: ConfirmationService,
    private messageService: MessageService) {}
  ngOnInit(): void {
    this.GetList()
  }

medicineList: any[] = [];
errmsg='';
msg='';
  GetList() {
  this.service.GetMethod('/GetMedicineList').subscribe(
    (res: any) => {
      console.log(res);
      this.medicineList = res.result;
      if(res.status =='ok'){
          this.msg=res.message;
        }
       else{
        this.errmsg=res.message;
       }
    }
  );
}
selectedMEDID: number | null= null;
// selectedMedicines:any[]=[];
deleteMed(MEDID: number) {
  if (!MEDID) {
   this.messageService.add({
        severity: 'warn',
        summary: 'Invalid',
        detail: 'Invalid medicine ID'
      });
    return;
  }
  this.selectedMEDID=MEDID;
  this.confirmationService.confirm({
      message: 'Are you sure you want to delete this medicine?',
      header: 'Confirm Delete',
      icon: 'fa fa-triangle-exclaimation',
      accept: () => {
        this.service.DeleteMethod('/DeleteMed', { MEDID: MEDID }).subscribe(
          (res) => {
            this.messageService.add({
              severity: 'success',
              summary: 'Deleted',
              detail: 'Medicine deleted successfully'
            });
// Refresh list here
           this.medicineList = this.medicineList.filter(med => med.MEDID !== MEDID);

          },
          (err) => {
            this.messageService.add({
              severity: 'error',
              summary: 'Delete Failed',
              detail: 'An error occurred while deleting.'
            });
          }
        );
      }
    });
  }
}



