import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MonitorComponent } from '../../shared/monitor/monitor.component';

@Component({
  selector: 'app-project-mbe',
  imports: [
    TranslatePipe,
    MonitorComponent
],
  templateUrl: './project-mbe.component.html',
  styleUrl: './project-mbe.component.scss',
})
export class ProjectMbeComponent {

}
