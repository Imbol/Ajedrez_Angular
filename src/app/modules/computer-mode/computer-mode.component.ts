import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ChessBoardComponent } from '../chess-board/chess-board.component';
import { StockfishService } from './stockfish.service';
import { ChessBoardService } from '../chess-board/chess-board.service';
import { Subscription, firstValueFrom } from 'rxjs';
import { Color } from 'src/app/chess-logic/models';


// Componente para el modo de juego contra la computadora
// Extiende de ChessBoardComponent para reutilizar la lógica del tablero de ajedrez
@Component({
  selector: 'app-computer-mode',
  templateUrl: '../chess-board/chess-board.component.html',
  styleUrls: ['../chess-board/chess-board.component.css']
})

// Este componente maneja la lógica específica del modo de juego contra la computadora
export class ComputerModeComponent extends ChessBoardComponent implements OnInit, OnDestroy {
  private computerSubscriptions$ = new Subscription();

  constructor(private stockfishService: StockfishService) {
    super(inject(ChessBoardService));
  }

  /* Inicializa el componente y suscripciones
    Escucha los cambios en la configuración de la computadora y el estado del tablero de ajedrez
    Realiza el movimiento de la computadora cuando sea su turno
    Si la computadora juega con las piezas blancas, voltea el tablero
    Limpia las suscripciones al destruir el componente*/
  public override ngOnInit(): void {
    super.ngOnInit();

    // Suscripciones para manejar la lógica del juego contra la computadora
    const computerConfiSubscription$: Subscription = this.stockfishService.computerConfiguration$.subscribe({
      next: (computerConfiguration) => {
        if (computerConfiguration.color === Color.White) this.flipBoard();
      }
    });

    // Suscripción al estado del tablero de ajedrez para realizar el movimiento de la computadora
    const chessBoardStateSubscription$: Subscription = this.chessBoardService.chessBoardState$.subscribe({
      next: async (FEN: string) => {
        if (this.chessBoard.isGameOver) {
          chessBoardStateSubscription$.unsubscribe();
          return;
        }

        // Verifica si es el turno de la computadora
        const player: Color = FEN.split(" ")[1] === "w" ? Color.White : Color.Black;
        if (player !== this.stockfishService.computerConfiguration$.value.color) return;

        // Realiza el movimiento de la computadora utilizando el servicio Stockfish
        const { prevX, prevY, newX, newY, promotedPiece } = await firstValueFrom(this.stockfishService.getBestMove(FEN));
        this.updateBoard(prevX, prevY, newX, newY, promotedPiece);
      }
    });

    this.computerSubscriptions$.add(chessBoardStateSubscription$);
    this.computerSubscriptions$.add(computerConfiSubscription$);
  }

  // Limpia las suscripciones al destruir el componente
  public override ngOnDestroy(): void {
    super.ngOnDestroy();
    this.computerSubscriptions$.unsubscribe();
  }
}
