import { Routes } from '@angular/router';
import { CustomerFeedback } from './customer-feedback/customer-feedback';

export const routes: Routes = [
    { path: '', redirectTo: 'feedback', pathMatch: 'full' },
    { path: 'feedback', component: CustomerFeedback}
];
