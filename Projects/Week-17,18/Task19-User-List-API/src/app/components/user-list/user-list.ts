
import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { UserService } from '../../services/user';
import { User } from '../../models/user';

@Component({
  imports: [],
  selector: 'app-user-list',
  styleUrl: './user-list.css',
  templateUrl: './user-list.html',
})
export class UserList implements OnInit {

  private userService = inject(UserService);

  users = signal<User[]>([]);

  searchTerm = signal('');

  filteredUsers = computed(() => {
    const search = this.searchTerm().trim().toLowerCase();

    return this.users().filter(user =>
      user.name.toLowerCase().includes(search)
    );
  });

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users.set(data);
        console.log(this.users());
      },
      error: (error) => {
        console.error('Error fetching users:', error);
      }
    });
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }
}
