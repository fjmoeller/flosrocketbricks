import { ApplicationConfig } from '@angular/core';
import {provideRouter, UrlSerializer, withDebugTracing} from '@angular/router';


import { provideClientHydration } from '@angular/platform-browser';
import { routes } from './app.routes';
import { provideHttpClient, withFetch } from '@angular/common/http';
import {TrailingSlashUrlSerializer} from "./trailing-slash-url-serializer";

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes,withDebugTracing()),
    {provide:UrlSerializer, useClass:TrailingSlashUrlSerializer},
    provideClientHydration(), provideHttpClient(withFetch())
  ]
};
