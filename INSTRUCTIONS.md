# Instructions

> Now we want to internationalize (i18n) our Application

## Install `ngx-translate`
copy the following command in to your terminal
```bash
npm i @ngx-translate/core @ngx-translate/http-loader
```
## Setup the HTTP Loader
adapt your `src/app/app.config.ts`
```ts
import {ApplicationConfig, provideZoneChangeDetection} from "@angular/core";
import {provideTranslateService, provideTranslateLoader} from "@ngx-translate/core";
import {provideTranslateHttpLoader} from "@ngx-translate/http-loader";

export const appConfig: ApplicationConfig = {
  providers: [
    ...
    provideTranslateService({
      loader: provideTranslateHttpLoader({
        prefix: '/assets/i18n/',
        suffix: '.json'
      }),
      fallbackLang: 'en',
      lang: 'en'
    })
  ],
};
```
## Initialize the `TranslateService`
Adapt your `src/app/app.ts`
```ts
import { Component, signal } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, TranslatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  constructor(
    private translate: TranslateService
  ) {
    this.translate.addLangs(['de', 'en', 'jp']);
    this.translate.setFallbackLang('en');
    this.setLanguage('en');
  }

  setLanguage(language: string): void {
    this.translate.use(language);    
  }
}
```

add the following files:

`public/de.json`
```json
{
    "test": "Der Test!",
    "about-me": "Über mich",
    "cv": "Lebenslauf"
}
```


`public/en.json`
```json
{
    "test": "The Test!",
    "about-me": "About me",
    "cv": "CV"
}
```

`public/jp.json`
```json
{
    "test": "テスト！",
    "about-me": "私について",
    "cv": "履歴書"
}
```
dapt your `src/app/app.html` file
```html
<nav class="teal">
    <div class="nav-wrapper">
        <a href="#" class="center brand-logo">Portfolio: Roy Manigley</a>
        <ul id="nav-mobile" class="right hide-on-med-and-down">
            <li><a [routerLink]="['/about-me']" routerLinkActive="active">{{ 'about-me' | translate}}</a></li>
            <li><a [routerLink]="['/cv']" routerLinkActive="active">{{ 'cv' | translate }}</a></li>
        </ul>
    </div>
</nav>
<div class="container">
    <router-outlet />
</div>
<button (click)="setLanguage('en')">EN</button>
<button (click)="setLanguage('de')">DE</button>
<button (click)="setLanguage('jp')">日</button>
{{ 'test' | translate }}
```