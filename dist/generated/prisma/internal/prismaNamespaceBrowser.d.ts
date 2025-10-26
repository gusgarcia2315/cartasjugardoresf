import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.AnyNull);
};
export declare const DbNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
export declare const JsonNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
export declare const AnyNull: {
    "__#private@#private": any;
    _getNamespace(): string;
    _getName(): string;
    toString(): string;
};
export declare const ModelName: {
    readonly Seleccion: "Seleccion";
    readonly Jugador: "Jugador";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const SeleccionScalarFieldEnum: {
    readonly id: "id";
    readonly pais: "pais";
    readonly confederacion: "confederacion";
    readonly campeonatosMundiales: "campeonatosMundiales";
    readonly escudoUrl: "escudoUrl";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SeleccionScalarFieldEnum = (typeof SeleccionScalarFieldEnum)[keyof typeof SeleccionScalarFieldEnum];
export declare const JugadorScalarFieldEnum: {
    readonly id: "id";
    readonly nombre: "nombre";
    readonly edad: "edad";
    readonly seleccionId: "seleccionId";
    readonly imagenUrl: "imagenUrl";
    readonly dribbling: "dribbling";
    readonly velocidad: "velocidad";
    readonly regate: "regate";
    readonly fisico: "fisico";
    readonly defensa: "defensa";
    readonly pase: "pase";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type JugadorScalarFieldEnum = (typeof JugadorScalarFieldEnum)[keyof typeof JugadorScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
