import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { Producto } from '../../modelo/producto'
import { CarritoService } from "../../servicios/carrito"

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalogo.html',
  styleUrl: './catalogo.css'
})
export class CatalogoComponent {

  productos: Producto[] = [
    { id: 1, nombre: 'Laptop Lenovo', precio: 3500, imagen: 'assets/laptop.jpg' },
    { id: 2, nombre: 'Mouse Gamer', precio: 150, imagen: 'assets/mouse.jpg' },
    { id: 3, nombre: 'Teclado Mecánico', precio: 250, imagen: 'assets/teclado.jpg' }
  ]

  constructor(private carritoService: CarritoService) {}

  comprar(producto: Producto) {
    this.carritoService.agregar(producto)
    alert('Producto agregado al carrito: ' + producto.nombre)
  }
}
