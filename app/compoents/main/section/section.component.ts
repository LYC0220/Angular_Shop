import { Component } from '@angular/core';
import { RouterOutlet,RouterLink } from '@angular/router';

//Material
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';

//Component
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [RouterOutlet,FooterComponent,MatSidenavModule,MatToolbarModule,MatListModule,MatExpansionModule,MatDividerModule,RouterLink],
  templateUrl: './section.component.html',
  styleUrl: './section.component.css'
})
export class SectionComponent {
}
