import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../services/login-service';

export const authGuard: CanActivateFn = (route, state) => {
  const logginService = inject(LoginService);
  const router = inject(Router);

  if(logginService.isAuthenticated())
  {
    return true;
  }
  else
  {
    router.navigate(['/']);
    return false;
  }

};
