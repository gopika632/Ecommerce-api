import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Card } from '../../ui/card/card';
import { ApiService } from '../../service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class Product implements OnInit {
  data: any[] = [];

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.api.getAllProducts().subscribe((res: any) => {
      this.data = res;
      this.cdr.detectChanges();
    });
  }
}