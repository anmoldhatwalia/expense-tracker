import { Component, OnInit } from '@angular/core';
import { TransactionService } from 'src/app/core/services/transaction.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {

  transactions:any[]= [];
  constructor(private service:TransactionService){}
  ngOnInit(){
    this.loadData();
  }
  loadData(){
      this.service.getAll().subscribe((res:any)=>{
      this.transactions = res
    });
  }
   delete(id: string) {
    if (confirm('Delete this transaction?')) {
      this.service.delete(id).subscribe(() => {
        this.loadData();
      });
    }
  }

}
