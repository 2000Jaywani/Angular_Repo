import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-photos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './photos.component.html',
  styleUrls: ['./photos.component.css']
})
export class PhotosComponent implements OnInit {

  photoList: any[] = [];

  newPhoto: any = {
    id: null,
    albumId: '',
    title: '',
    url: '',
    thumbnailUrl: ''
  };

  isEditMode: boolean = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getAllPhotos();
  }

  // GET API
  getAllPhotos() {
    this.http.get<any[]>("https://jsonplaceholder.typicode.com/photos")
      .subscribe({
        next: (result) => {
          this.photoList = result.slice(0, 20);
        },
        error: (err) => console.error(err)
      });
  }

  // SAVE or UPDATE
  onSavephoto() {

    if (this.isEditMode) {
      // UPDATE
      this.http.put(`https://jsonplaceholder.typicode.com/photos/${this.newPhoto.id}`, this.newPhoto)
        .subscribe({
          next: () => {
            alert("Photo Updated Successfully ✅");

            const index = this.photoList.findIndex(p => p.id === this.newPhoto.id);
            if (index !== -1) {
              this.photoList[index] = { ...this.newPhoto };
            }

            this.resetForm();
          },
          error: (err) => console.error(err)
        });

    } else {
      // ADD
      this.http.post("https://jsonplaceholder.typicode.com/photos", this.newPhoto)
        .subscribe({
          next: () => {
            alert("Photo Added Successfully ✅");

            this.newPhoto.id = Date.now(); // local id
            this.photoList.unshift({ ...this.newPhoto });

            this.resetForm();
          },
          error: (err) => console.error(err)
        });
    }
  }

  // EDIT
  onEdit(photo: any) {
    this.newPhoto = { ...photo };
    this.isEditMode = true;
  }

  // DELETE
  onDelete(id: number, index: number) {
    if (confirm("Are you sure to delete?")) {
      this.http.delete(`https://jsonplaceholder.typicode.com/photos/${id}`)
        .subscribe({
          next: () => {
            alert("Deleted Successfully ❌");
            this.photoList.splice(index, 1);
          },
          error: (err) => console.error(err)
        });
    }
  }

  // RESET
  resetForm() {
    this.newPhoto = {
      id: null,
      albumId: '',
      title: '',
      url: '',
      thumbnailUrl: ''
    };
    this.isEditMode = false;
  }

}