import { Routes } from '@angular/router';
import { ValentinePage } from './pages/valentine/valentine';

export const routes: Routes = [
    { path: '', component: ValentinePage },
    { path: '**', redirectTo: '' }
];
