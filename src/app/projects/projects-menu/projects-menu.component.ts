import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-projects-menu',
  imports: [
    RouterLink,
    TranslatePipe
  ],
  templateUrl: './projects-menu.component.html',
  styleUrl: './projects-menu.component.scss',
})
export class ProjectsMenuComponent {

  private themeService = inject(ThemeService);

  theme = this.themeService.theme;

}
