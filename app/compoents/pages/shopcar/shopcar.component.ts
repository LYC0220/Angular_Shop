import { Component } from '@angular/core';
import {SelectionModel} from '@angular/cdk/collections';

//Material
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import {MatCheckboxModule} from '@angular/material/checkbox';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
  Imgurl: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Hydrogen', weight: 179, symbol: '10',Imgurl:'../../../../assets/商品照片.png'},
  {position: 2, name: 'Helium', weight: 426, symbol: '2',Imgurl:'../../../../assets/商品照片.png'},
  {position: 3, name: 'Lithium', weight: 600, symbol: '35',Imgurl:'../../../../assets/商品照片.png'},
  {position: 4, name: 'Beryllium', weight: 122, symbol: '3',Imgurl:'../../../../assets/商品照片.png'},
  {position: 5, name: 'Boron', weight: 111, symbol: '5',Imgurl:'../../../../assets/商品照片.png'},
];

@Component({
  selector: 'app-shopcar',
  standalone: true,
  imports: [MatTableModule,MatToolbarModule, MatButtonModule,MatCheckboxModule],
  templateUrl: './shopcar.component.html',
  styleUrl: './shopcar.component.css'
})
export class ShopcarComponent {
  displayedColumns: string[] = ['Imgurl', 'name', 'symbol',  'weight','position','select'];
  dataSource = new MatTableDataSource<PeriodicElement>(ELEMENT_DATA);
  selection = new SelectionModel<PeriodicElement>(true, []);

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  toggleAllRows() {
    if (this.isAllSelected()) {
      this.selection.clear();
      return;
    }

    this.selection.select(...this.dataSource.data);
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: PeriodicElement): string {
    if (!row) {
      return `${this.isAllSelected() ? 'deselect' : 'select'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }
}