
import { Routes } from '@angular/router';
import { HostelManagement}from  './pages/hostel-management/hostel-management';
import { LetsConnect } from './pages/lets-connect/lets-connect';
import { About } from './pages/about/about';
export const routes: Routes = [
  {
    path: '',
    component: LetsConnect
  },
 
  {
  path: 'products/sales/hostel-management',
  component: HostelManagement
},
{
  path: 'products/about',
  component: About
}
];


