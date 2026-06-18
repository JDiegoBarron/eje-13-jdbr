import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginInterface } from '../model/login/interface';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  urlBase = 'https://examen-ii-jdbr.onrender.com/';
  constructor(private httpClient:HttpClient){
    
  }
  login(usuario:LoginInterface):Observable<any>{
      return this.httpClient.post(this. urlBase='auth/login', usuario)
  }
 
  guardarToken(token:string, role:string){
      //Guardar info 
      localStorage.setItem("token", token);
      localStorage.setItem("role",role);
  }
  
  cerrarSesion(){
      localStorage.removeItem("token");
      localStorage.removeItem("role");
  }
  recuperarToken():string | null{
      return localStorage.getItem("token");
  }
  sesionIniciada():boolean{
      if (this.recuperarToken()==null)
        return true
      else
        return false
  }
  
}
