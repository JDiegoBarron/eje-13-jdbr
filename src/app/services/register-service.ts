import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RegisterInterface } from '../models/Registro/interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RegisterService {
  urlBase = 'https://examen-ii-jdbr.onrender.com/';
  constructor(private httpClient:HttpClient){
  }
  
  registrarse(usuario:RegisterInterface):Observable<any>{
      return this.httpClient.post(this.urlBase+'user', usuario, {timeout:10000})
  }
 
}
