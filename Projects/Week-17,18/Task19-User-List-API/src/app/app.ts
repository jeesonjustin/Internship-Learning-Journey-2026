import { Component } from '@angular/core';
import { UserList } from './components/user-list/user-list';

@Component({
  selector: 'app-root',
  imports: [UserList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}