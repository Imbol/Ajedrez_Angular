import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ChessMove, ComputerConfiguration, StockfishQueryParams, StockfishResponse, stockfishLevels } from './models';
import { BehaviorSubject, Observable, of, switchMap } from 'rxjs';
import { Color, FENChar } from 'src/app/chess-logic/models';

/*Servicio para interactuar con el motor de ajedrez Stockfish
Stockfish es un motor que se ejecuta en segundo plano (Web Worker)*/
@Injectable({
  providedIn: 'root' // Este servicio se proporciona a nivel de aplicación
})

// Este servicio se encarga de comunicarse con la API de Stockfish para obtener el mejor movimiento
// basado en la configuración del jugador y el estado actual del tablero.
export class StockfishService {
  private readonly api: string = "https://stockfish.online/api/s/v2.php"; // URL de la API de Stockfish

  public computerConfiguration$ = new BehaviorSubject<ComputerConfiguration>({ color: Color.Black, level: 1 }); // Configuración del jugador de computadora

  constructor(private http: HttpClient) { } // Inyección del HttpClient para realizar peticiones HTTP

  // Convierte una letra de columna (a-h) a coordenada Y (0-7)
  private convertColumnLetterToYCoord(string: string): number {
    return string.charCodeAt(0) - "a".charCodeAt(0);
  }

  // Convierte una coordenada Y (0-7) a letra de columna (a-h)
  private promotedPiece(piece: string | undefined): FENChar | null {
    if (!piece) return null;
    const computerColor: Color = this.computerConfiguration$.value.color;
    if (piece === "n") return computerColor === Color.White ? FENChar.WhiteKnight : FENChar.BlackKnight;
    if (piece === "b") return computerColor === Color.White ? FENChar.WhiteBishop : FENChar.BlackBishop;
    if (piece === "r") return computerColor === Color.White ? FENChar.WhiteRook : FENChar.BlackRook;
    return computerColor === Color.White ? FENChar.WhiteQueen : FENChar.BlackQueen;
  }

  // Convierte un movimiento de Stockfish en un objeto ChessMove
  private moveFromStockfishString(move: string): ChessMove {
    const prevY: number = this.convertColumnLetterToYCoord(move[0]);
    const prevX: number = Number(move[1]) - 1;
    const newY: number = this.convertColumnLetterToYCoord(move[2]);
    const newX: number = Number(move[3]) - 1;
    const promotedPiece = this.promotedPiece(move[4]);
    return { prevX, prevY, newX, newY, promotedPiece };
  }

  // Obtiene el mejor movimiento de Stockfish basado en la posición FEN actual
  public getBestMove(fen: string): Observable<ChessMove> {
    const queryParams: StockfishQueryParams = {
      fen,
      depth: stockfishLevels[this.computerConfiguration$.value.level],
    };

    let params = new HttpParams().appendAll(queryParams);

    return this.http.get<StockfishResponse>(this.api, { params })
      .pipe(
        switchMap(response => {
          const bestMove: string = response.bestmove.split(" ")[1];
          return of(this.moveFromStockfishString(bestMove));
        })
      )
  }
}
