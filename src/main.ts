import { importLibrary, setOptions } from '@googlemaps/js-api-loader';
import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

async function start() {
  const key = (window as Window & { BAKERO_GOOGLE_MAPS_API_KEY?: string }).BAKERO_GOOGLE_MAPS_API_KEY;
  if (key) {
    setOptions({ key });
    try {
      await Promise.all([importLibrary('maps'), importLibrary('geometry')]);
    } catch (error) {
      console.error('Google Maps could not be loaded', error);
    }
  }
  await platformBrowserDynamic().bootstrapModule(AppModule);
}

start().catch(error => console.error(error));
