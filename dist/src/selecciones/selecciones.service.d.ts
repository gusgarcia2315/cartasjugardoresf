import { PrismaService } from '../prisma.service';
export declare class SeleccionesService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findOne(id: number): Promise<{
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
    findJugadores(id: number): Promise<{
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
