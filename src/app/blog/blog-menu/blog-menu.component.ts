import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
import { TranslatePipe } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-menu',
  imports: [
    RouterLink,
    TranslatePipe,
    CommonModule
  ],
  templateUrl: './blog-menu.component.html',
  styleUrl: './blog-menu.component.scss',
})
export class BlogMenuComponent {

  private themeService = inject(ThemeService);

  

}
