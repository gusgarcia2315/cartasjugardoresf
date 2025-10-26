import { PrismaService } from '../prisma.service';
export declare class JugadoresService {
    private prisma;
    constructor(prisma: PrismaService);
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
    findOne(id: number): Promise<{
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
