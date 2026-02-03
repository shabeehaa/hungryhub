import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  constructor(private router: Router) {}

  signupForm = new FormGroup({
    fullname: new FormControl('fullname'),
    email: new FormControl('email'),
    password: new FormControl('password'),
    confirm_password: new FormControl('confirm_password'),
  });

  onSignup(event: Event) {
    event.preventDefault();
    console.log(this.signupForm.value);
    console.log('Signup attempt');
    this.router.navigate(['/login']);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
