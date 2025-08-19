import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from "@angular/material/icon";
import { MoveList } from 'src/app/chess-logic/models';

/* Componente para mostrar la lista de movimientos en una partida de ajedrez
  Permite navegar a posiciones anteriores en el historial de movimientos
  Utiliza Angular Material para los botones y los iconos*/
@Component({
  selector: 'app-move-list',
  templateUrl: './move-list.component.html',
  styleUrls: ['./move-list.component.css'],
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule]
})
export class MoveListComponent {
  @Input({ required: true }) public moveList!: MoveList; // Lista de movimientos de la partida
  @Input({ required: true }) public gameHistoryPointer: number = 0; // Puntero del historial de movimientos
  @Input({ required: true }) public gameHistoryLength: number = 1; // Longitud del historial de movimientos
  @Output() public showPreviousPositionEvent = new EventEmitter<number>(); // Evento para mostrar una posición anterior en el historial de movimientos

  // Método para mostrar una posición anterior en el historial de movimientos
  public showPreviousPosition(moveIndex: number): void {
    this.showPreviousPositionEvent.emit(moveIndex);
  }
}
