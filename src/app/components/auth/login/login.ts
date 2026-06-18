import { Component, signal } from '@angular/core';
import { form, required, FormField } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { LoginInterface } from '../../../model/login/interface';
import { LoginService } from '../../../services/login-service';


@Component({
  selector: 'app-login',
  imports: [RouterLink, FormField],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
    loginModel = signal<LoginInterface>({
      username:'',
      password:''
    })
    loginform = form(this.loginModel,(schemaPath)=>{
      required(schemaPath.username,{message:"El usuario es requerido"})
      required(schemaPath.password,{message:"El password es requerido"})
    })
    constructor(private loginService:LoginService, private router:Router){

    }
    login(){
        this.loginService.login(this.loginModel()).subscribe({
          next:(response)=>{
            console.log(response.access_token)   
            this.loginService.guardarToken(response.access_token,response.user.role);
            this.router.navigate(['/layout/dash'])
          },
          error:(err)=>{
              alert('Ususario y/o clave incorrectos')
          },
        })
    }
}
