import { FENChar, Coords, Color } from "../models";
import { Piece } from "./piece";

/*Este código define la clase Bishop que representa un alfil en el juego de ajedrez.
  El alfil se mueve en diagonal y puede ocupar cualquier número de casillas en esa dirección
  hasta que encuentre una pieza o el borde del tablero.
  La clase hereda de la clase Piece y define sus características específicas, como el carácter FEN
  y las direcciones de movimiento.
  El alfil puede ser de color blanco*/
export class Bishop extends Piece {
    protected override _FENChar: FENChar;
    protected override _directions: Coords[] = [
        { x: 1, y: 1 },
        { x: 1, y: -1 },
        { x: -1, y: 1 },
        { x: -1, y: -1 }
    ];

    constructor(private pieceColor: Color) {
        super(pieceColor);
        this._FENChar = pieceColor === Color.White ? FENChar.WhiteBishop : FENChar.BlackBishop;
    }
}
