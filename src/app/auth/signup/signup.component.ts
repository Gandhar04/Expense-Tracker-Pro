import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {
  signupForm!: FormGroup;
  validPassword: boolean = true;
  constructor(fb:FormBuilder) { }

  ngOnInit() {
    this.signupForm = new FormBuilder().group({
      name: ['', Validators.required,],
      email: ['', [Validators.required, Validators.email]],
      password: ['' ,Validators.required],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });

    // Subscribe to form changes to check passwords in real-time
    this.signupForm.valueChanges.subscribe(() => {
      this.checkPasswordMatch();
    });
  }

  // Custom validator to check password match
  passwordMatchValidator = (form: FormGroup) => {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    
    if (password && confirmPassword && password !== confirmPassword) {
      return { passwordMismatch: true };
    }
    return null;
  }

  // Method to check password match and update validPassword
  checkPasswordMatch() {
    if (this.signupForm.get('password')?.value !== this.signupForm.get('confirmPassword')?.value) {
      this.validPassword = false;
    } else {
      this.validPassword = true;
    }
  }
  onSubmit() {
    // Check password match before submitting
    if (this.signupForm.get('password')?.value !== this.signupForm.get('confirmPassword')?.value) {
      this.validPassword = false;
      // Set custom error on confirmPassword field
      this.signupForm.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      return;
    } else {
      this.validPassword = true;
      // Clear the error if passwords match
      const confirmPasswordControl = this.signupForm.get('confirmPassword');
      if (confirmPasswordControl?.hasError('passwordMismatch')) {
        confirmPasswordControl.setErrors(null);
      }
    }
    
    if (this.signupForm.valid) {
      console.log('Name:', this.signupForm.get('name')?.value);
      console.log('Email:', this.signupForm.get('email')?.value);
      console.log('Password:', this.signupForm.get('password')?.value);
      console.log('Confirm Password:', this.signupForm.get('confirmPassword')?.value);
      console.log('Full form:', this.signupForm.value);
    } else {
      console.log('Form is invalid');
    }
  }
}
