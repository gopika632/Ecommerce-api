import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit {
  product: any = null;
  id: any;

  constructor(private api: ApiService, private cdr: ChangeDetectorRef, private ar: ActivatedRoute) {}

  ngOnInit() {
    this.id = this.ar.snapshot.params['id'];
    this.api.getSingleProduct(this.id).subscribe((res: any) => {
      this.product = res;
      this.cdr.detectChanges();
    });
  }
}