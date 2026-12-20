import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  loginObj: any = {
    userName: '',
    password: '',
  };

  constructor(private router: Router) {}

  onLogin() {
    debugger;
    if (this.loginObj.userName === 'admin' && this.loginObj.password === 'admin123') {
      localStorage.setItem('cartUser', this.loginObj.userName);
      this.router.navigateByUrl('/dashboard');
    } else if (this.loginObj.userName === 'user' && this.loginObj.password === 'admin123') {
      localStorage.setItem('cartUser', this.loginObj.userName);
      this.router.navigateByUrl('/user-dashboard');
    } else {
      alert('Usuário ou senha inválidos. Por favor, tente novamente.');
    }
  }
}
