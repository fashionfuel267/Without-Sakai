import { Component, OnInit } from '@angular/core';
import { AcClass } from '../../Services/ac-class';
import { error } from 'console';
import { ACClass } from '../../Models/acclass.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [CommonModule,
    FormsModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit{

  entity:ACClass={
    Name: '',
    Id: 0
  }
  constructor(public srv:AcClass){}
  ngOnInit(): void {
   this.load();
  }
  load(){
     this.srv.Get().subscribe({
  next:(res)=>{
 console.log(res)
   },
  error:(er)=>{
    console.log(er)
  }
})
   
  }
submit(){
  this.srv.Post(this.entity).subscribe({
    next:(res)=>{
   console.log(res)
   this.load();
    },
    error(err) {
      
    },
  })
}
}
