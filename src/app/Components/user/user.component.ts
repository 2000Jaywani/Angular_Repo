import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {

  // USER LIST (DUMMY DATA)
  userList: any[] = [
    {
      userId: 1,
      fullName: 'John Doe',
      emailId: 'john@gmail.com',
      password: '123',
      mobileNo: '9876543210'
    },
    {
      userId: 2,
      fullName: 'Jane Smith',
      emailId: 'jane@gmail.com',
      password: '456',
      mobileNo: '9123456780'
    }
  ];

  // FORM OBJECT
  newUser: any = {
    userId: null,
    fullName: '',
    emailId: '',
    password: '',
    mobileNo: ''
  };

  isEditMode: boolean = false;

  // SAVE or UPDATE
  onSaveUser() {

    if (this.isEditMode) {
      // UPDATE
      const index = this.userList.findIndex(u => u.userId === this.newUser.userId);

      if (index !== -1) {
        this.userList[index] = { ...this.newUser };
      }

      alert("User Updated ✅");

    } else {
      // ADD
      this.newUser.userId = Date.now();
      this.userList.unshift({ ...this.newUser });

      alert("User Added ✅");
    }

    this.resetForm();
  }

  // EDIT
  onEdit(user: any) {
    this.newUser = { ...user };
    this.isEditMode = true;
  }

  // DELETE
  onDelete(id: number, index: number) {
    if (confirm("Are you sure to delete?")) {
      this.userList.splice(index, 1);
      alert("User Deleted ❌");
    }
  }

  // RESET
  resetForm() {
    this.newUser = {
      userId: null,
      fullName: '',
      emailId: '',
      password: '',
      mobileNo: ''
    };
    this.isEditMode = false;
  }

} 