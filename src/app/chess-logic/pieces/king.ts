import { FENChar, Coords, Color } from "../models";
import { Piece } from "./piece";

/*Este código define la clase King que representa un rey en el juego de ajedrez.
  El rey se mueve una casilla en cualquier dirección y puede ser capturado.
  La clase hereda de la clase Piece y define sus características específicas, como el carácter FEN
  y las direcciones de movimiento.
  El rey puede ser de color blanco*/
export class King extends Piece {
    private _hasMoved: boolean = false;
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
        this._FENChar = pieceColor === Color.White ? FENChar.WhiteKing : FENChar.BlackKing;
    }

    public get hasMoved(): boolean {
        return this._hasMoved;
    }

    public set hasMoved(_) {
        this._hasMoved = true;
    }
}
