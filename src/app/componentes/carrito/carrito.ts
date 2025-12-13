import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { CarritoService } from "../../servicios/carrito"

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css'
})
export class CarritoComponent {

  constructor(public carritoService: CarritoService) {}
}
