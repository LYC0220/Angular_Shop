import { Component,EventEmitter,Output,OnInit } from '@angular/core';
import { FormsModule  } from '@angular/forms';

//material
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSliderModule} from '@angular/material/slider';

//interface
import { FilterOptions } from '../../../../@models/shop-interface';

@Component({
  selector: 'app-home-select',
  standalone: true,
  imports: [MatSelectModule,MatFormFieldModule,MatSliderModule,FormsModule ],
  templateUrl: './select.component.html',
  styleUrl: './select.component.css'
})
export class SelectComponent implements OnInit{
  @Output() filterChanged = new EventEmitter<{ type: string, sort: string, min: number, max: number }>();

  ngOnInit() {
    this.filterChanged.emit({ 
      type: this.selectedType, 
      sort: this.selectedSort, 
      min: this.minPrice, 
      max: this.maxPrice 
    });
  }

  selectedType: string = '全部商品';
  selectedSort: string = '上架時間';
  minPrice = 0;
  maxPrice = 90000;

  onTypeChange(value: string) {
    this.selectedType = value;
    this.emitFilter();
  }

  onSortChange(value: string) {
    this.selectedSort = value;
    this.emitFilter();
  }

  emitFilter() {
    const fitter: FilterOptions = {
      type: this.selectedType,
      sort: this.selectedSort,
      min: this.minPrice,
      max: this.maxPrice,
    };
  
    this.filterChanged.emit(fitter);
  }


}
