import { JugadoresService } from './jugadores.service';
export declare class JugadoresController {
    private readonly jugadoresService;
    constructor(jugadoresService: JugadoresService);
    findAll(): Promise<({
        seleccion: {
            pais: string;
            confederacion: string;
            campeonatosMundiales: number;
            escudoUrl: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
    } & {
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
    })[]>;
    findOne(id: string): Promise<{
        seleccion: {
            pais: string;
            confederacion: string;
            campeonatosMundiales: number;
            escudoUrl: string;
            createdAt: Date;
            updatedAt: Date;
            id: number;
        };
    } & {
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
    }>;
}
