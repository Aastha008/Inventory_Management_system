import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations'; // ✅ Import animation provider
import { appConfig } from './app/app.config';
import { App } from './app/app';

// ✅ Add provideAnimations to the providers array
bootstrapApplication(App, {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    provideAnimations() // ✅ Enables Angular animations (required for PrimeNG dialogs, toasts, etc.)
  ]
}).catch((err) => console.error(err));
