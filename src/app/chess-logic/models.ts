import { Piece } from "./pieces/piece";

// Importa las clases de piezas necesarias
export enum Color {
    White,
    Black
}

// Define las coordenadas del tablero
export type Coords = {
    x: number;
    y: number;
}

// Define los caracteres FEN para cada tipo de pieza
export enum FENChar {
    WhitePawn = "P",
    WhiteKnight = "N",
    WhiteBishop = "B",
    WhiteRook = "R",
    WhiteQueen = "Q",
    WhiteKing = "K",
    BlackPawn = "p",
    BlackKnight = "n",
    BlackBishop = "b",
    BlackRook = "r",
    BlackQueen = "q",
    BlackKing = "k"
}

// Mapa de caracteres FEN a clases de piezas
export const pieceImagePaths: Readonly<Record<FENChar, string>> = {
    [FENChar.WhitePawn]: "assets/pieces/white pawn.svg",
    [FENChar.WhiteKnight]: "assets/pieces/white knight.svg",
    [FENChar.WhiteBishop]: "assets/pieces/white bishop.svg",
    [FENChar.WhiteRook]: "assets/pieces/white rook.svg",
    [FENChar.WhiteQueen]: "assets/pieces/white queen.svg",
    [FENChar.WhiteKing]: "assets/pieces/white king.svg",
    [FENChar.BlackPawn]: "assets/pieces/black pawn.svg",
    [FENChar.BlackKnight]: "assets/pieces/black knight.svg",
    [FENChar.BlackBishop]: "assets/pieces/black bishop.svg",
    [FENChar.BlackRook]: "assets/pieces/black rook.svg",
    [FENChar.BlackQueen]: "assets/pieces/black queen.svg",
    [FENChar.BlackKing]: "assets/pieces/black king.svg"
}

export type SafeSquares = Map<string, Coords[]>; // Mapa de coordenadas seguras para cada pieza

// Define los tipos de movimientos posibles
export enum MoveType {
    Capture,
    Castling,
    Promotion,
    Check,
    CheckMate,
    BasicMove
}

// Define el tipo de movimiento con información sobre la pieza, coordenadas y tipo de movimiento
export type LastMove = {
    piece: Piece;
    prevX: number;
    prevY: number;
    currX: number;
    currY: number;
    moveType: Set<MoveType>;
}

// Define el tipo de estado del rey, indicando si está en jaque y su posición
type KingChecked = {
    isInCheck: true;
    x: number;
    y: number;
}

// Define el tipo de estado del rey cuando no está en jaque
type KingNotChecked = {
    isInCheck: false;
}

export type CheckState = KingChecked | KingNotChecked; // Estado del rey, puede ser jaque o no jaque

export type MoveList = ([string, string?])[]; // Lista de movimientos, donde cada movimiento es una tupla con la notación y una posible aclaración

// Define el tipo de historial del juego, que incluye el último movimiento, el estado del rey y el tablero
export type GameHistory = {
    lastMove: LastMove | undefined;
    checkState: CheckState;
    board: (FENChar | null)[][];
}[];
