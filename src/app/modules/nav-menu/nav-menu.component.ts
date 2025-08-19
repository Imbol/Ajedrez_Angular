import { Component } from '@angular/core';
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatButtonModule } from "@angular/material/button"
import { RouterModule } from '@angular/router';
import { MatDialog, MatDialogModule } from "@angular/material/dialog";
import { PlayAgainstComputerDialogComponent } from '../play-against-computer-dialog/play-against-computer-dialog.component';

/*Componente para el menú de navegación de la aplicación
  Contiene un botón para iniciar una partida contra la IA
  y un botón para abrir el diálogo de configuración de la IA
  El diálogo de configuración de la IA se abre al hacer clic en el botón correspondiente
  El componente utiliza Angular Material para el diseño y la funcionalidad de los botones y diálogos*/
@Component({
  selector: 'app-nav-menu',
  templateUrl: './nav-menu.component.html',
  styleUrls: ['./nav-menu.component.css'],
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, RouterModule, MatDialogModule]
})
export class NavMenuComponent {

  constructor(private dialog: MatDialog) { }

  public playAgainstComputer(): void {
    this.dialog.open(PlayAgainstComputerDialogComponent);
  }
}
