import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environment';
import { Observable } from 'rxjs';
import { ACClass } from '../Models/acclass.model';
 
@Injectable({
  providedIn: 'root'
})
export class AcClass {
  constructor(private client:HttpClient){

  }
  Get():Observable<AcClass[]>{
    //debugger;
    console.log(environment.apiUrl+"AcademyClass")
   return this.client.get<AcClass[]>(environment.apiUrl+"AcademyClass")
  }
  Post(entiy:ACClass) {
    //debugger;
    console.log(entiy)
   return this.client.post (environment.apiUrl+"AcademyClass",entiy)
  }
}
