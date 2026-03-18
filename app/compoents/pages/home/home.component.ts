import { Component,inject,OnInit } from '@angular/core';
import { ActivatedRoute,RouterLink,Router   } from '@angular/router';

//Material
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardActions } from '@angular/material/card';

//Models
import { ShopInterface,FilterOptions } from '../../../@models/shop-interface';

//Services
import { ShopService } from '../../../@services/shop.service';

//components
import { SelectComponent } from './select/select.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [MatCardModule, MatButtonModule,MatGridListModule,MatCardActions,SelectComponent,RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{

  allShops: ShopInterface[] = [];
  filteredShopList : ShopInterface[] = [];

  shopService: ShopService = inject(ShopService);
  route: ActivatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  filter: FilterOptions = {
    type: '全部商品',
    sort: '上架時間',
    min: 0,
    max: Number.MAX_VALUE
  };

  category: string = 'all';
  showFilter = true

  ngOnInit() {
    this.allShops = this.shopService.getShops();

    // 訂閱路由參數變化
    this.route.params.subscribe(params => {
      this.category = params['category'];
      console.log('目前類型:', this.category);
      this.applyFilters();
    });

    this.applyFilters();
  }

  onFilterChanged(newFilter: FilterOptions) {
    this.filter = newFilter;
    this.applyFilters();
  }

  applyFilters(){
    let list = [...this.allShops];

    // 類別
    if (this.category !== 'all') {
      list = list.filter(s => s.category === this.category);
    }

    // 價格區間
    list = list.filter(s => s.price >= this.filter.min && s.price <= this.filter.max);

    // 類型
    if (this.filter.type === '熱門商品') {
      list = list.filter(s => s.rating > 4.5);
    }

    // 排序
    switch (this.filter.sort) {
      case '上架時間': list.sort((a, b) => b.id - a.id); break;
      case '價格由低到高': list.sort((a, b) => a.price - b.price); break;
      case '價格由高到低': list.sort((a, b) => b.price - a.price); break;
      case '銷量由高到低': list.sort((a, b) => b.sell - a.sell); break;
      case '銷量由低到高': list.sort((a, b) => a.sell - b.sell); break;
    }

    this.filteredShopList = list;
  }

  navigateToShop(shopId: number) {
    this.showFilter = false; // 點擊卡片隱藏篩選
    // 導向目前路徑 + shop.id
    console.log(shopId)
    this.router.navigate(['/home', this.category, shopId]); 
  }

}
