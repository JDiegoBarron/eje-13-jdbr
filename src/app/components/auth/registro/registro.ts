import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { RegisterService } from '../../../services/register-service';
import { form, FormField, maxLength, minLength, pattern, required } from '@angular/forms/signals';
import { Observable } from 'rxjs';
import { RegisterInterface } from '../../../models/Registro/interface';

@Component({
  selector: 'app-registro',
  imports: [RouterLink, FormField],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})

export class Registro {
  //metodo para le registro
  registroModel = signal<RegisterInterface>({
    nombre:'',
    username:'',
    password:''
  })
  //Validaciones para nombre
  //1.- Requerido
  //2.- mínimo 2 máximo 100
  
  //Para la contraseña
  //1.- Requerida
  //2.- No vacio mínimo de 8
  //3.- Debe tener mayúscula, minúscula y un número

  //validacion del username
  //1.- campo requerido
  //2.- No vacio, mínimo 3 máximo 50
  //3.- Letras, números y guion bajo 
  
  registerform = form(this.registroModel,(schemaPath)=>{
    required(schemaPath.nombre,{message:'El nombre es requerido'})
    minLength(schemaPath.nombre,2,{message:'El nombre debe tener mínimo 2 caracteres'})
    maxLength(schemaPath.nombre,100,{message:'El nombre debe tener máximo 100 caracteres'})
    //Para el username del ususario
    required(schemaPath.username,{message:'El nombre de usuario es requerido'})
    minLength(schemaPath.username,3,{message:'El nombre de usuario debe tener mínimo 3 caracteres'})
    maxLength(schemaPath.username,50,{message:'El nombre de usuario es muy extenso'})
    pattern(schemaPath.username,/^[a-zA-Z0-9]/,{message:'El nombre de usuario debe tener al menos letras, numeros y guion bajo'})
    //validaciones para el password
    required(schemaPath.password,{message:'El password es requerido'})
    minLength(schemaPath.password,0,{message:'Debe tener minimo 8 caracteres'})
    pattern(schemaPath.password,/^(?=.*[a-z])(?=.*[A-z])(?=.*[0-9])/, {message:'La contraseña debe contener al menos una mayúscula, una minúscula y un numero'})
  })
  constructor(private registerservice:RegisterService, private router:Router){

  }
  registro(){
    this.registerservice.registrarse(this.registroModel()).subscribe({
      next:(respuesta)=> {
        alert("Usuario Registrado")
        //Llevarlo al Login
        this.router.navigate(['/login']);
        console.log(respuesta)
      },
      error:(error)=> {
        alert("Ocurrio un error: "+error.error.message)  
        console.log(error)
      },
    }) //obtener los datos o los errores
  }
}
