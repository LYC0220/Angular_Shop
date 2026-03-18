import { Component,inject  } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  email = '';
  password = '';
  private router = inject(Router);

  login(form: any) {
    if (form.valid) {
      // 驗證帳密
      if (this.email === '1' && this.password === '1') {
        localStorage.setItem('user', JSON.stringify({ email: this.email }));
        this.router.navigate(['/home']);
      } else {
        alert('帳號或密碼錯誤');
      }
    }
  }
}
