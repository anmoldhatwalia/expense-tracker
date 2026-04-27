import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  form={
    email:'',
    password:''
  };

  loading:boolean = false;
  errorMsg='';




  constructor(private auth: AuthService,
    private router : Router
  ) { }
  
  login() {
    if (!this.form.email || !this.form.password) {
      this.errorMsg = 'All fields are required';
      return;
    }
    this.loading=true;
    this.errorMsg='';

    this.auth.login(this.form).subscribe({
      next:(res:any)=>{
        // save token
        localStorage.setItem('token',res.token);

        // go to dashboard
        this.router.navigate(['/transactions']);
        console.log("login succesfully")
      },
      error:(err)=>{
        this.errorMsg = err?.error?.msg || 'Login Failed';
        this.loading = false
      },
      complete:()=>{
        this.loading=false;
      }
    })
  }
};