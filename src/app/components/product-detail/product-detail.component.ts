import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent implements OnInit {
  name: string = '';
  img: string = '';
  price: string = '';

  private products: any = {
    Avocado: { img: 'assets/avocado.png', price: '$10.00' },
    Orange: { img: 'assets/orange.png', price: '$12.00' },
    Pomegranate: { img: 'assets/pomegranate.png', price: '$8.00' },
    Peach: { img: 'assets/peach.png', price: '$15.00' },
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const productName = this.route.snapshot.paramMap.get('name');
    if (productName && this.products[productName]) {
      this.name = productName;
      this.img = this.products[productName].img;
      this.price = this.products[productName].price;
    } else {
      this.router.navigate(['/']);
    }
    window.scrollTo(0, 0);
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
