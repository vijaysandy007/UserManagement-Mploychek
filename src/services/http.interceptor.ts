import { HttpEventType, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const clonedRequest = req.clone({
    setHeaders: {
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`,
    },
  });

  return next(clonedRequest).pipe(
    tap(event => {
      if (event.type === HttpEventType.Response) {
        if (event.status == 401 || event.status == 403) {
          localStorage.clear();
          router.navigate(['/login']);
        }
      }
    })
  );
};
