import { Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { SignupComponent } from "./signup/signup.component";

export const authRoutes : Routes = [
    {
        path: 'login',
        component: LoginComponent,
        title: 'Login - Expense Tracker Pro'
    },
    {
        path: 'signup',
        component: SignupComponent,
        title: 'Sign Up - Expense Tracker Pro'
    }
];