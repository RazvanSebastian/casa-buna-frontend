import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { ToastNotifier } from './toast-notifier/toast-notififer';

function getErrorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'Nu s-a putut realiza conexiunea cu serverul.';
  }

  const response = error.error;
  if (
    typeof response === 'object' &&
    response !== null &&
    'error' in response &&
    typeof response.error === 'string' &&
    response.error.trim()
  ) {
    return response.error;
  }

  return 'A aparut o eroare la procesarea cererii.';
}

export const httpErrorInterceptor: HttpInterceptorFn = (request, next) => {
  const toastNotifier = inject(ToastNotifier);

  return next(request).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        toastNotifier.error(getErrorMessage(error));
      }

      return throwError(() => error);
    }),
  );
};
