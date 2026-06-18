import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { jwtInterceptor } from './interceptors/jwt-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    provideHttpClient(withInterceptors([jwtInterceptor]))
    ///eso es todo amigos  - examen y Proyecto Final
    
    //guards
    //formularios y validaciones
    //interfaces
    //servicios
    //Rutas
    //Autenticacion con jwt
    //Interceptores
    //Plantillas
    //Signals

  ]
};
