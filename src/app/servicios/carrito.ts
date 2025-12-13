import { Injectable, signal } from '@angular/core'
import { Producto } from '../modelo/producto'

@Injectable({
  providedIn: 'root'
})
export class CarritoService {

  private carrito = signal<Producto[]>(this.cargarCarrito())

  private cargarCarrito(): Producto[] {
    try {
      const data = localStorage.getItem('carrito')
      return data ? JSON.parse(data) : []
    } catch {
      return []
    }
  }

  agregar(producto: Producto) {
    const carritoActual = this.carrito()
    carritoActual.push(producto)
    this.carrito.set([...carritoActual])
    localStorage.setItem('carrito', JSON.stringify(carritoActual))
    console.log('Producto agregado:', producto)
  }

  obtener() {
    return this.carrito()
  }

  limpiar() {
    this.carrito.set([])
    localStorage.removeItem('carrito')
  }
}
