import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Productos{
  id:number;
  nombre:string;
  precio:number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tpEstructurasCamp');
  usuarioLogueado: boolean=true;
  login(){
    this.usuarioLogueado=true;
  }
  logout(){
    this.usuarioLogueado=false;
  }

  producto: Productos[]=[
  {id:1, nombre:'manzana', precio:100},
  {id:2, nombre:'anana', precio:560},
  {id:3, nombre:'naranja', precio:300},
  {id:4, nombre:'pera', precio:400}
  ]

VaciarLista(){
  this.producto=[];
}

busqueda: string= '';

get productosFiltradas() {
 if (!this.busqueda.trim())
 return this.producto;
 return this.producto.filter(prod =>
 prod.nombre.toLowerCase()
 .includes(
 this.busqueda.toLowerCase()
 )
 );
}

categoria: string='electronica';

}