import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  form = {
    name:'',
    email:'',
    password:''
  };

  loading = false;
  errorMsg= '';

  constructor(private auth : AuthService,
    private router : Router
  ){}

  register(){
    if (!this.form.name || !this.form.email || !this.form.password) {
      this.errorMsg = 'All fields are required';
      return;
    }
    this.loading = true;
    this.errorMsg = '';

    this.auth.register(this.form).subscribe({ next :(res :any)=>{
      console.log('User Registered');
      this.router.navigate(['/login'])
    },
    error :(err)=> {
      this.errorMsg = err?.error?.msg || 'Registration failed';
      this.loading = false;
      
    },
    complete :()=> {
      this.loading = false;
      
    },
  
  })
  }

}
