import { Color, Coords, FENChar } from "../models";

/* Este código define la clase Piece que es la clase base para todas las piezas de ajedrez.
   Contiene propiedades comunes como el color de la pieza y su representación en FEN.*/
export abstract class Piece {
    protected abstract _FENChar: FENChar;
    protected abstract _directions: Coords[];

    constructor(private _color: Color) { }

    public get FENChar(): FENChar {
        return this._FENChar;
    }

    public get directions(): Coords[] {
        return this._directions;
    }

    public get color(): Color {
        return this._color;
    }
}
