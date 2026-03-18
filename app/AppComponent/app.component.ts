import { Component } from '@angular/core';;
import { RouterOutlet,RouterLink } from '@angular/router';

//Component
import { SectionComponent } from '../compoents/main/section/section.component';
import { FooterComponent } from '../compoents/main/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SectionComponent,FooterComponent,RouterOutlet,RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'AngularShop';
}
