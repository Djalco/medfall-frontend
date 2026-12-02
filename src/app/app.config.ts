import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { LucideContact, 
  LucideDatabase, 
  LucideHeartPulse, 
  LucideLayers, 
  LucideLayoutDashboard, 
  LucideLightbulb, LucideListChecks, 
  LucidePill, LucideShieldCheck, 
  LucideSlidersHorizontal, LucideTarget,
   LucideTriangle, 
   LucideUsers,
    provideLucideIcons } from '@lucide/angular'

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideClientHydration(),
    provideLucideIcons(
      LucideLayoutDashboard,
      LucideDatabase,
      LucideLayers,
      LucidePill,
      LucideTarget,
      LucideHeartPulse,
      LucideShieldCheck,
      LucideListChecks,
      LucideTriangle,
      LucideLightbulb,
      LucideSlidersHorizontal,
      LucideUsers,
      LucideContact
    )
  ]
};
