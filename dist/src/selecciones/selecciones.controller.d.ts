import { SeleccionesService } from './selecciones.service';
export declare class SeleccionesController {
    private readonly seleccionesService;
    constructor(seleccionesService: SeleccionesService);
    findAll(): Promise<({
        jugadores: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            nombre: string;
            edad: number;
            seleccionId: number;
            imagenUrl: string;
            dribbling: number;
            velocidad: number;
            regate: number;
            fisico: number;
            defensa: number;
            pase: number;
        }[];
    } & {
        pais: string;
        confederacion: string;
        campeonatosMundiales: number;
        escudoUrl: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    })[]>;
    findOne(id: string): Promise<{
        jugadores: {
            createdAt: Date;
            updatedAt: Date;
            id: number;
            nombre: string;
            edad: number;
            seleccionId: number;
            imagenUrl: string;
            dribbling: number;
            velocidad: number;
            regate: number;
            fisico: number;
            defensa: number;
            pase: number;
        }[];
    } & {
        pais: string;
        confederacion: string;
        campeonatosMundiales: number;
        escudoUrl: string;
        createdAt: Date;
        updatedAt: Date;
        id: number;
    }>;
    findJugadores(id: string): Promise<{
        createdAt: Date;
        updatedAt: Date;
        id: number;
        nombre: string;
        edad: number;
        seleccionId: number;
        imagenUrl: string;
        dribbling: number;
        velocidad: number;
        regate: number;
        fisico: number;
        defensa: number;
        pase: number;
    }[]>;
}
