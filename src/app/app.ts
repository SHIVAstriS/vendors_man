import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LetsConnect } from './pages/lets-connect/lets-connect';
import { HostelManagement } from './pages/hostel-management/hostel-management';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LetsConnect,HostelManagement],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Lets_connect');
}

