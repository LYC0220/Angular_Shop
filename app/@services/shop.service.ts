import { Injectable } from '@angular/core';
import { ShopInterface } from '../@models/shop-interface';
import { shoplist } from '../../DB/SHOP'

@Injectable({
  providedIn: 'root'
})
export class ShopService {

  private shoplist: ShopInterface[] = shoplist

  getShops(): ShopInterface[] {
    return this.shoplist;
  }

  getShopById(id: number): ShopInterface | undefined {
    return this.shoplist.find(s => s.id === id);
  }

}
