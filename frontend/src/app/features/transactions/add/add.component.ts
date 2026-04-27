import { Component } from '@angular/core';
import { TransactionService } from 'src/app/core/services/transaction.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent {

  form = {
    amount: '',
    category: '',
    type: 'expense',
    note:''
  };
  constructor(private services: TransactionService) { }

  add() {
    this.services.create(this.form).subscribe({
      next: () => {
        alert('Transaction added successfully');

        //reset form
        this.form = {
          amount: '',
          category: '',
          type: 'expense',
          note:''
        };
      },
      error: (err) =>{
        console.error(err);
      }
    })
  }

}
