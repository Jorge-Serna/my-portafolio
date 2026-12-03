import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class LanguagesService {

  translateService = inject(TranslateService)

  currentLang = signal(this.translateService.getCurrentLang());

  constructor(){

    const savedLang = localStorage.getItem('lang') as 'es' | 'en' | null;

    this.translateService.onLangChange.subscribe( e => {
      this.currentLang.set( e.lang )
    })
  }

  setLanguage(lang: string){

    this.translateService.use(lang);
    localStorage.setItem('lang', lang);
    
  }
  
}
