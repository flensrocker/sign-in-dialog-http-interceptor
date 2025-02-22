import {
  ApplicationConfig,
  provideExperimentalZonelessChangeDetection,
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import {
  authSignInInterceptor,
  provideMaterialDialogAuthSignIn,
} from './libs/auth';

import {
  DummyjsonAuthSignInClient,
  dummyjsonAuthTokenInterceptor,
} from './libs/dummyjson';

export const appConfig: ApplicationConfig = {
  providers: [
    provideExperimentalZonelessChangeDetection(),
    provideAnimationsAsync(),
    provideHttpClient(
      withInterceptors([dummyjsonAuthTokenInterceptor, authSignInInterceptor])
    ),
    provideMaterialDialogAuthSignIn(DummyjsonAuthSignInClient),
  ],
};
