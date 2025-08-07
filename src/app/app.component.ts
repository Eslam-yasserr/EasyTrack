import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header.component";
import { UserComponent } from "./user/user.component";
import { DUMMY_USERS } from './dummy-user';
import { TasksComponent } from "./tasks/tasks.component";

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'project1';
  users = DUMMY_USERS;
  selectUserId ?:string;

  get selectedUser(){
    return this.users.find( (user) => user.id === this.selectUserId );
  }

  onSelectUser(id: string) {
    this.selectUserId = id
  }
}
