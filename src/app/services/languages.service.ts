import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root',
})
export class LanguagesService {

  translateService = inject(TranslateService)

  currentLang = signal(this.translateService.getCurrentLang());

  constructor(){

    const storedLang = localStorage.getItem('lang');

    if( storedLang ){
      this.translateService.use( storedLang );
    }

    this.translateService.onLangChange.subscribe( e => {
      this.currentLang.set( e.lang );
      localStorage.setItem( 'lang', e.lang );
    })
  }

  setLanguage(lang: string){
    this.translateService.use(lang);
  }
  
}
