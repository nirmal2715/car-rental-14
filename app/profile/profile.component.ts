import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  frntImage: string | ArrayBuffer | null = null;
  bacckImage: string | ArrayBuffer | null = null;

  constructor() { }

  ngOnInit(): void {
  }

  frontImage(fileInput: HTMLInputElement): void {
    if (fileInput.files && fileInput.files[0]) {
      const file = fileInput.files[0];
      const reader = new FileReader();
      const validTypes = ['image/jpeg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        alert('Unsupported file type. Please upload JPG or PNG.');
        return;
      }

      reader.onload = () => {
        this.frntImage = reader.result;
        // console.log(this.frntImage);
        
      };
      reader.readAsDataURL(file);
    } else {
      alert('No file selected. Please choose a file.');
    }
  }
  backImage(fileInput: HTMLInputElement): void {
    if (fileInput.files && fileInput.files[0]) {
      const file = fileInput.files[0];
      const reader = new FileReader();
      const validTypes = ['image/jpeg', 'image/png'];
      if (!validTypes.includes(file.type)) {
        alert('Unsupported file type. Please upload JPG or PNG.');
        return;
      }

      reader.onload = () => {
        this.bacckImage = reader.result;
        // console.log(this.frntImage);
        
      };
      reader.readAsDataURL(file);
    } else {
      alert('No file selected. Please choose a file.');
    }
  }
 
}
