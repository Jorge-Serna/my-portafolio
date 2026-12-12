import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MonitorComponent } from '../../shared/monitor/monitor.component';

@Component({
  selector: 'app-project-krautschau',
  imports: [
    TranslatePipe,
    MonitorComponent
  ],
  templateUrl: './project-krautschau.component.html',
  styleUrl: './project-krautschau.component.scss',
})
export class ProjectKrautschauComponent {

}
