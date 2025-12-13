import { Routes } from '@angular/router'
import { CatalogoComponent } from './componentes/catalogo/catalogo'
import { CarritoComponent } from './componentes/carrito/carrito'
import { ReporteComponent } from './componentes/reporte/reporte'

export const routes: Routes = [
  { path: '', component: CatalogoComponent },
  { path: 'carrito', component: CarritoComponent },
  { path: 'reporte', component: ReporteComponent }
]
