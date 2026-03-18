import { Component,OnInit,inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

//Material
import {MatCardModule} from '@angular/material/card';
import {MatListModule} from '@angular/material/list';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { MatOption } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';

//Services
import { ShopService } from '../../../../@services/shop.service';

//Interfaces
import { ShopInterface } from '../../../../@models/shop-interface';

@Component({
  selector: 'app-item',
  standalone: true,
  imports: [MatCardModule,MatListModule,MatFormFieldModule,MatInputModule,MatSelect,MatOption,MatRadioModule,FormsModule],
  templateUrl: './item.component.html',
  styleUrl: './item.component.css'
})
export class ItemComponent implements OnInit {

  route = inject(ActivatedRoute);
  shopService = inject(ShopService);
  shop? : ShopInterface;
  formData = {shipping: '', selectedType: '', quantity: 1};

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('shopId'));

      this.shop = this.shopService.getShopById(id);
      // console.log(this.shop?.name)
    });
    
  }

  onSubmit(form: any) {

      const formData = form.value;
      
      if (!formData.shipping || !formData.selectedType || !formData.quantity) {
        alert('⚠ 請填寫完整表單！');
        return;
      }

      const result = {
        name: this.shop?.name,
        price: this.shop?.price,
        shipping: formData.shipping,
        selectedType: formData.selectedType,
        quantity: formData.quantity,
        Total:`${Number(this.shop?.price) * formData.quantity}`
      };

      console.log('送出的資料:', result);
      // 這裡可以改成 emit 出去或傳給 service
    }

}
