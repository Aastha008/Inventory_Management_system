import { Component } from '@angular/core';
import { NgFor,CommonModule } from '@angular/common';
import { Services } from '../../Services/services';
import { Router } from '@angular/router';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-supplier-list',
  imports: [CommonModule,ConfirmDialogModule,ToastModule],
  templateUrl: './supplier-list.html',
  styleUrl: './supplier-list.css',
  providers:[ConfirmationService,MessageService]
})
export class SupplierList {
constructor(private service: Services,private router: Router,private confirmationService: ConfirmationService,
    private messageService: MessageService) {}
  ngOnInit(): void {
    this.GetList()
  }

SupplierList: any[] = [];
  msg='';
  errmsg='';
  GetList() {
  this.service.GetMethod('/GetSupplierList').subscribe(
    (res: any) => {
      console.log(res);
      this.SupplierList = res.result;
      if(res.status =='ok'){
          this.msg="list printed successfully";
        }
        else{
          this.errmsg=res.message;
        }
    }
  );
}
selectedSUPID: number | null= null;
selectedMedicines:any[]=[];
viewMedicines(SUPID: number) {
  if (!SUPID) {
    alert("Invalid supplier ID");
    return;
  }
  this.selectedSUPID=SUPID;
  this.service.GetMethod('/GetMedListBySupId', { SUPID: SUPID }).subscribe(res => {
    console.log(res.result);
    this.selectedMedicines = res.result;
  });
}
selectedSupId:number | null=null;
deleteSup(SupId: number) {
  console.log(SupId)
  //debugger
  if (!SupId) {
   this.messageService.add({
        severity: 'warn',
        summary: 'Invalid',
        detail: 'Invalid supplier ID'
      });
    return;
  }
  this.selectedSupId=SupId;
  this.confirmationService.confirm({
      message: 'Are you sure you want to delete this supplier?',
      header: 'Confirm Delete',
      icon: 'fa fa-triangle-exclaimation',
      accept: () => {
        console.log("Calling backend to delete:", SupId);
        this.service.DeleteMethod('/DeleteSup', { SUPID: SupId }).subscribe(
          (res) => {
            this.messageService.add({
              severity: 'success',
              summary: 'Deleted',
              detail: 'Supplier deleted successfully'
            });
// Refresh list here
           this.SupplierList = this.SupplierList.filter(sup => sup.SUPID !== SupId);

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
