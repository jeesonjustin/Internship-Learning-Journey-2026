import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-customer-feedback',
  styleUrl: './customer-feedback.css',
  templateUrl: './customer-feedback.html',
})
export class CustomerFeedback {
  private fb = inject(FormBuilder).nonNullable;

customerForm = this.fb.group({
  customerName: ['', [Validators.required, Validators.minLength(2)]],
  email: ['', [Validators.required, Validators.email]],
  rating: ['', [Validators.required]],
  feedback: ['', [Validators.required, Validators.minLength(10)]]
});

submittedFeedback: {customerName: string, email: string, rating: string, feedback: string} | null = null;

onSubmit() {
  if (this.customerForm.invalid) {
    this.customerForm.markAllAsTouched();
    return;
  } 
  this.submittedFeedback = this.customerForm.getRawValue();
  console.log('Submitted Feedback:', this.submittedFeedback);
}
}
