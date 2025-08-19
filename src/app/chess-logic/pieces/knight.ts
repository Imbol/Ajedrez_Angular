import { FENChar, Coords, Color } from "../models";
import { Piece } from "./piece";

/* Este código define la clase Knight que representa un caballo en el juego de ajedrez.
   El caballo se mueve en forma de "L", es decir, dos casillas en una dirección y una casilla en perpendicular.
   La clase hereda de la clase Piece y define sus características específicas, como el carácter FEN
   y las direcciones de movimiento.
   El caballo puede ser de color blanco*/
export class Knight extends Piece {
    protected override _FENChar: FENChar;
    protected override _directions: Coords[] = [
        { x: 1, y: 2 },
        { x: 1, y: -2 },
        { x: -1, y: 2 },
        { x: -1, y: -2 },
        { x: 2, y: 1 },
        { x: 2, y: -1 },
        { x: -2, y: 1 },
        { x: -2, y: -1 }
    ];

    constructor(private pieceColor: Color) {
        super(pieceColor);
        this._FENChar = pieceColor === Color.White ? FENChar.WhiteKnight : FENChar.BlackKnight;
    }
}
