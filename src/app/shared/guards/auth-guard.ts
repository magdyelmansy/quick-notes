import { inject } from '@angular/core';
import { ActivatedRoute, CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const isActive = sessionStorage.getItem('token') ? true : false
  const _route = inject(Router)
  if (!isActive) {
    _route.navigate(['auth'])
  }
  return true;
};
