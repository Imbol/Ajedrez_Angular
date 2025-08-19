import { Component } from '@angular/core';

/* Esta es la clase principal del componente de la aplicación Angular
  Define el título de la aplicación y se utiliza en la plantilla para mostrarlo
  El título se inicializa con el valor 'chess-game', que es el nombre del juego de ajedrez*/
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'chess-game';
}
