import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login-service';
import { inject } from '@angular/core';

export const AuthGuard: CanActivateFn = (route, state) => {
  
  //Verificiar si esta con sesion inicisada
  const loginService = inject(LoginService)
  const router = inject(Router)
  if(loginService.sesionIniciada())
  {
    //1.- En caso de que si, permite mostrar los componentes
    return true;
  }else
  {
      //2.- En caso de que no, redireccionar la login
      router.navigateByUrl('/login')
      return false;
  }
  //Por default regresa true, permite el acceso a las rutas que se van a pagar

  return true;
};
