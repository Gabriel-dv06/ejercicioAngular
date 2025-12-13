import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { CarritoService } from "../../servicios/carrito"
import { Producto } from '../../modelo/producto'

@Component({
  selector: 'app-reporte',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reporte.html',
  styleUrl: './reporte.css'
})
export class ReporteComponent {
  compras: Producto[] = []

  constructor(private carritoService: CarritoService) {
    this.compras = this.carritoService.obtener()
  }
}

