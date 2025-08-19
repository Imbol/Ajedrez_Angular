import { FENChar, Coords, Color } from "../models";
import { Piece } from "./piece";

/* Este código define la clase Queen que representa una reina en el juego de ajedrez.
   Una reina puede moverse en cualquier dirección (horizontal, vertical o diagonal) y cualquier número de casillas. */
export class Queen extends Piece {
    protected override _FENChar: FENChar;
    protected override _directions: Coords[] = [
        { x: 0, y: 1 },
        { x: 0, y: -1 },
        { x: 1, y: 0 },
        { x: 1, y: -1 },
        { x: 1, y: 1 },
        { x: -1, y: 0 },
        { x: -1, y: 1 },
        { x: -1, y: -1 }
    ];

    constructor(private pieceColor: Color) {
        super(pieceColor);
        this._FENChar = pieceColor === Color.White ? FENChar.WhiteQueen : FENChar.BlackQueen;
    }
}
