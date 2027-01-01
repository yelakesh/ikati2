import { ApplicationConfig, LOCALE_ID, provideZoneChangeDetection } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeEs from '@angular/common/locales/es';
import { provideRouter, withInMemoryScrolling, withViewTransitions } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './interceptors/auth.interceptor';
import { sinMovimiento } from './utils/movimiento';
import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';

// Precios y fechas en formato español (6,99 €)
registerLocaleData(localeEs);

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(
    routes,
    withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    withViewTransitions({
      skipInitialTransition: true,
      // Con movimiento reducido, o si la pestaña no se ve, el cambio de página es inmediato
      onViewTransitionCreated: ({ transition }) => {
        if (sinMovimiento() || document.hidden) transition.skipTransition();
      },
    })
  ), provideHttpClient(withInterceptors([authInterceptor])), provideAnimations(), { provide: LOCALE_ID, useValue: 'es' }]
};
