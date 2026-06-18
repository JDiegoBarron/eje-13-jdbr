import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { LoginService } from '../services/login-service';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  //Recuperar el token 
  const loginService = inject(LoginService)
  const token = loginService.recuperarToken()
  if(token){
      const reqClome = req.clone({
          setHeaders:{
            Authorization: 'Bearer'
          }
      })
      return next(reqClome)
  }else
    return next(req);
};
