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
