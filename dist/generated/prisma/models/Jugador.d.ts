import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
export type JugadorModel = runtime.Types.Result.DefaultSelection<Prisma.$JugadorPayload>;
export type AggregateJugador = {
    _count: JugadorCountAggregateOutputType | null;
    _avg: JugadorAvgAggregateOutputType | null;
    _sum: JugadorSumAggregateOutputType | null;
    _min: JugadorMinAggregateOutputType | null;
    _max: JugadorMaxAggregateOutputType | null;
};
export type JugadorAvgAggregateOutputType = {
    id: number | null;
    edad: number | null;
    seleccionId: number | null;
    dribbling: number | null;
    velocidad: number | null;
    regate: number | null;
    fisico: number | null;
    defensa: number | null;
    pase: number | null;
};
export type JugadorSumAggregateOutputType = {
    id: number | null;
    edad: number | null;
    seleccionId: number | null;
    dribbling: number | null;
    velocidad: number | null;
    regate: number | null;
    fisico: number | null;
    defensa: number | null;
    pase: number | null;
};
export type JugadorMinAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    edad: number | null;
    seleccionId: number | null;
    imagenUrl: string | null;
    dribbling: number | null;
    velocidad: number | null;
    regate: number | null;
    fisico: number | null;
    defensa: number | null;
    pase: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type JugadorMaxAggregateOutputType = {
    id: number | null;
    nombre: string | null;
    edad: number | null;
    seleccionId: number | null;
    imagenUrl: string | null;
    dribbling: number | null;
    velocidad: number | null;
    regate: number | null;
    fisico: number | null;
    defensa: number | null;
    pase: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type JugadorCountAggregateOutputType = {
    id: number;
    nombre: number;
    edad: number;
    seleccionId: number;
    imagenUrl: number;
    dribbling: number;
    velocidad: number;
    regate: number;
    fisico: number;
    defensa: number;
    pase: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type JugadorAvgAggregateInputType = {
    id?: true;
    edad?: true;
    seleccionId?: true;
    dribbling?: true;
    velocidad?: true;
    regate?: true;
    fisico?: true;
    defensa?: true;
    pase?: true;
};
export type JugadorSumAggregateInputType = {
    id?: true;
    edad?: true;
    seleccionId?: true;
    dribbling?: true;
    velocidad?: true;
    regate?: true;
    fisico?: true;
    defensa?: true;
    pase?: true;
};
export type JugadorMinAggregateInputType = {
    id?: true;
    nombre?: true;
    edad?: true;
    seleccionId?: true;
    imagenUrl?: true;
    dribbling?: true;
    velocidad?: true;
    regate?: true;
    fisico?: true;
    defensa?: true;
    pase?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type JugadorMaxAggregateInputType = {
    id?: true;
    nombre?: true;
    edad?: true;
    seleccionId?: true;
    imagenUrl?: true;
    dribbling?: true;
    velocidad?: true;
    regate?: true;
    fisico?: true;
    defensa?: true;
    pase?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type JugadorCountAggregateInputType = {
    id?: true;
    nombre?: true;
    edad?: true;
    seleccionId?: true;
    imagenUrl?: true;
    dribbling?: true;
    velocidad?: true;
    regate?: true;
    fisico?: true;
    defensa?: true;
    pase?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type JugadorAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.JugadorWhereInput;
    orderBy?: Prisma.JugadorOrderByWithRelationInput | Prisma.JugadorOrderByWithRelationInput[];
    cursor?: Prisma.JugadorWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | JugadorCountAggregateInputType;
    _avg?: JugadorAvgAggregateInputType;
    _sum?: JugadorSumAggregateInputType;
    _min?: JugadorMinAggregateInputType;
    _max?: JugadorMaxAggregateInputType;
};
export type GetJugadorAggregateType<T extends JugadorAggregateArgs> = {
    [P in keyof T & keyof AggregateJugador]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateJugador[P]> : Prisma.GetScalarType<T[P], AggregateJugador[P]>;
};
export type JugadorGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.JugadorWhereInput;
    orderBy?: Prisma.JugadorOrderByWithAggregationInput | Prisma.JugadorOrderByWithAggregationInput[];
    by: Prisma.JugadorScalarFieldEnum[] | Prisma.JugadorScalarFieldEnum;
    having?: Prisma.JugadorScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: JugadorCountAggregateInputType | true;
    _avg?: JugadorAvgAggregateInputType;
    _sum?: JugadorSumAggregateInputType;
    _min?: JugadorMinAggregateInputType;
    _max?: JugadorMaxAggregateInputType;
};
export type JugadorGroupByOutputType = {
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
    createdAt: Date;
    updatedAt: Date;
    _count: JugadorCountAggregateOutputType | null;
    _avg: JugadorAvgAggregateOutputType | null;
    _sum: JugadorSumAggregateOutputType | null;
    _min: JugadorMinAggregateOutputType | null;
    _max: JugadorMaxAggregateOutputType | null;
};
type GetJugadorGroupByPayload<T extends JugadorGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<JugadorGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof JugadorGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], JugadorGroupByOutputType[P]> : Prisma.GetScalarType<T[P], JugadorGroupByOutputType[P]>;
}>>;
export type JugadorWhereInput = {
    AND?: Prisma.JugadorWhereInput | Prisma.JugadorWhereInput[];
    OR?: Prisma.JugadorWhereInput[];
    NOT?: Prisma.JugadorWhereInput | Prisma.JugadorWhereInput[];
    id?: Prisma.IntFilter<"Jugador"> | number;
    nombre?: Prisma.StringFilter<"Jugador"> | string;
    edad?: Prisma.IntFilter<"Jugador"> | number;
    seleccionId?: Prisma.IntFilter<"Jugador"> | number;
    imagenUrl?: Prisma.StringFilter<"Jugador"> | string;
    dribbling?: Prisma.IntFilter<"Jugador"> | number;
    velocidad?: Prisma.IntFilter<"Jugador"> | number;
    regate?: Prisma.IntFilter<"Jugador"> | number;
    fisico?: Prisma.IntFilter<"Jugador"> | number;
    defensa?: Prisma.IntFilter<"Jugador"> | number;
    pase?: Prisma.IntFilter<"Jugador"> | number;
    createdAt?: Prisma.DateTimeFilter<"Jugador"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Jugador"> | Date | string;
    seleccion?: Prisma.XOR<Prisma.SeleccionScalarRelationFilter, Prisma.SeleccionWhereInput>;
};
export type JugadorOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    edad?: Prisma.SortOrder;
    seleccionId?: Prisma.SortOrder;
    imagenUrl?: Prisma.SortOrder;
    dribbling?: Prisma.SortOrder;
    velocidad?: Prisma.SortOrder;
    regate?: Prisma.SortOrder;
    fisico?: Prisma.SortOrder;
    defensa?: Prisma.SortOrder;
    pase?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    seleccion?: Prisma.SeleccionOrderByWithRelationInput;
};
export type JugadorWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.JugadorWhereInput | Prisma.JugadorWhereInput[];
    OR?: Prisma.JugadorWhereInput[];
    NOT?: Prisma.JugadorWhereInput | Prisma.JugadorWhereInput[];
    nombre?: Prisma.StringFilter<"Jugador"> | string;
    edad?: Prisma.IntFilter<"Jugador"> | number;
    seleccionId?: Prisma.IntFilter<"Jugador"> | number;
    imagenUrl?: Prisma.StringFilter<"Jugador"> | string;
    dribbling?: Prisma.IntFilter<"Jugador"> | number;
    velocidad?: Prisma.IntFilter<"Jugador"> | number;
    regate?: Prisma.IntFilter<"Jugador"> | number;
    fisico?: Prisma.IntFilter<"Jugador"> | number;
    defensa?: Prisma.IntFilter<"Jugador"> | number;
    pase?: Prisma.IntFilter<"Jugador"> | number;
    createdAt?: Prisma.DateTimeFilter<"Jugador"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Jugador"> | Date | string;
    seleccion?: Prisma.XOR<Prisma.SeleccionScalarRelationFilter, Prisma.SeleccionWhereInput>;
}, "id">;
export type JugadorOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    edad?: Prisma.SortOrder;
    seleccionId?: Prisma.SortOrder;
    imagenUrl?: Prisma.SortOrder;
    dribbling?: Prisma.SortOrder;
    velocidad?: Prisma.SortOrder;
    regate?: Prisma.SortOrder;
    fisico?: Prisma.SortOrder;
    defensa?: Prisma.SortOrder;
    pase?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.JugadorCountOrderByAggregateInput;
    _avg?: Prisma.JugadorAvgOrderByAggregateInput;
    _max?: Prisma.JugadorMaxOrderByAggregateInput;
    _min?: Prisma.JugadorMinOrderByAggregateInput;
    _sum?: Prisma.JugadorSumOrderByAggregateInput;
};
export type JugadorScalarWhereWithAggregatesInput = {
    AND?: Prisma.JugadorScalarWhereWithAggregatesInput | Prisma.JugadorScalarWhereWithAggregatesInput[];
    OR?: Prisma.JugadorScalarWhereWithAggregatesInput[];
    NOT?: Prisma.JugadorScalarWhereWithAggregatesInput | Prisma.JugadorScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Jugador"> | number;
    nombre?: Prisma.StringWithAggregatesFilter<"Jugador"> | string;
    edad?: Prisma.IntWithAggregatesFilter<"Jugador"> | number;
    seleccionId?: Prisma.IntWithAggregatesFilter<"Jugador"> | number;
    imagenUrl?: Prisma.StringWithAggregatesFilter<"Jugador"> | string;
    dribbling?: Prisma.IntWithAggregatesFilter<"Jugador"> | number;
    velocidad?: Prisma.IntWithAggregatesFilter<"Jugador"> | number;
    regate?: Prisma.IntWithAggregatesFilter<"Jugador"> | number;
    fisico?: Prisma.IntWithAggregatesFilter<"Jugador"> | number;
    defensa?: Prisma.IntWithAggregatesFilter<"Jugador"> | number;
    pase?: Prisma.IntWithAggregatesFilter<"Jugador"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Jugador"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Jugador"> | Date | string;
};
export type JugadorCreateInput = {
    nombre: string;
    edad: number;
    imagenUrl: string;
    dribbling?: number;
    velocidad?: number;
    regate?: number;
    fisico?: number;
    defensa?: number;
    pase?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    seleccion: Prisma.SeleccionCreateNestedOneWithoutJugadoresInput;
};
export type JugadorUncheckedCreateInput = {
    id?: number;
    nombre: string;
    edad: number;
    seleccionId: number;
    imagenUrl: string;
    dribbling?: number;
    velocidad?: number;
    regate?: number;
    fisico?: number;
    defensa?: number;
    pase?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type JugadorUpdateInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    edad?: Prisma.IntFieldUpdateOperationsInput | number;
    imagenUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    dribbling?: Prisma.IntFieldUpdateOperationsInput | number;
    velocidad?: Prisma.IntFieldUpdateOperationsInput | number;
    regate?: Prisma.IntFieldUpdateOperationsInput | number;
    fisico?: Prisma.IntFieldUpdateOperationsInput | number;
    defensa?: Prisma.IntFieldUpdateOperationsInput | number;
    pase?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    seleccion?: Prisma.SeleccionUpdateOneRequiredWithoutJugadoresNestedInput;
};
export type JugadorUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    edad?: Prisma.IntFieldUpdateOperationsInput | number;
    seleccionId?: Prisma.IntFieldUpdateOperationsInput | number;
    imagenUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    dribbling?: Prisma.IntFieldUpdateOperationsInput | number;
    velocidad?: Prisma.IntFieldUpdateOperationsInput | number;
    regate?: Prisma.IntFieldUpdateOperationsInput | number;
    fisico?: Prisma.IntFieldUpdateOperationsInput | number;
    defensa?: Prisma.IntFieldUpdateOperationsInput | number;
    pase?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type JugadorCreateManyInput = {
    id?: number;
    nombre: string;
    edad: number;
    seleccionId: number;
    imagenUrl: string;
    dribbling?: number;
    velocidad?: number;
    regate?: number;
    fisico?: number;
    defensa?: number;
    pase?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type JugadorUpdateManyMutationInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    edad?: Prisma.IntFieldUpdateOperationsInput | number;
    imagenUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    dribbling?: Prisma.IntFieldUpdateOperationsInput | number;
    velocidad?: Prisma.IntFieldUpdateOperationsInput | number;
    regate?: Prisma.IntFieldUpdateOperationsInput | number;
    fisico?: Prisma.IntFieldUpdateOperationsInput | number;
    defensa?: Prisma.IntFieldUpdateOperationsInput | number;
    pase?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type JugadorUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    edad?: Prisma.IntFieldUpdateOperationsInput | number;
    seleccionId?: Prisma.IntFieldUpdateOperationsInput | number;
    imagenUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    dribbling?: Prisma.IntFieldUpdateOperationsInput | number;
    velocidad?: Prisma.IntFieldUpdateOperationsInput | number;
    regate?: Prisma.IntFieldUpdateOperationsInput | number;
    fisico?: Prisma.IntFieldUpdateOperationsInput | number;
    defensa?: Prisma.IntFieldUpdateOperationsInput | number;
    pase?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type JugadorListRelationFilter = {
    every?: Prisma.JugadorWhereInput;
    some?: Prisma.JugadorWhereInput;
    none?: Prisma.JugadorWhereInput;
};
export type JugadorOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type JugadorCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    edad?: Prisma.SortOrder;
    seleccionId?: Prisma.SortOrder;
    imagenUrl?: Prisma.SortOrder;
    dribbling?: Prisma.SortOrder;
    velocidad?: Prisma.SortOrder;
    regate?: Prisma.SortOrder;
    fisico?: Prisma.SortOrder;
    defensa?: Prisma.SortOrder;
    pase?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type JugadorAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    edad?: Prisma.SortOrder;
    seleccionId?: Prisma.SortOrder;
    dribbling?: Prisma.SortOrder;
    velocidad?: Prisma.SortOrder;
    regate?: Prisma.SortOrder;
    fisico?: Prisma.SortOrder;
    defensa?: Prisma.SortOrder;
    pase?: Prisma.SortOrder;
};
export type JugadorMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    edad?: Prisma.SortOrder;
    seleccionId?: Prisma.SortOrder;
    imagenUrl?: Prisma.SortOrder;
    dribbling?: Prisma.SortOrder;
    velocidad?: Prisma.SortOrder;
    regate?: Prisma.SortOrder;
    fisico?: Prisma.SortOrder;
    defensa?: Prisma.SortOrder;
    pase?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type JugadorMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nombre?: Prisma.SortOrder;
    edad?: Prisma.SortOrder;
    seleccionId?: Prisma.SortOrder;
    imagenUrl?: Prisma.SortOrder;
    dribbling?: Prisma.SortOrder;
    velocidad?: Prisma.SortOrder;
    regate?: Prisma.SortOrder;
    fisico?: Prisma.SortOrder;
    defensa?: Prisma.SortOrder;
    pase?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type JugadorSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    edad?: Prisma.SortOrder;
    seleccionId?: Prisma.SortOrder;
    dribbling?: Prisma.SortOrder;
    velocidad?: Prisma.SortOrder;
    regate?: Prisma.SortOrder;
    fisico?: Prisma.SortOrder;
    defensa?: Prisma.SortOrder;
    pase?: Prisma.SortOrder;
};
export type JugadorCreateNestedManyWithoutSeleccionInput = {
    create?: Prisma.XOR<Prisma.JugadorCreateWithoutSeleccionInput, Prisma.JugadorUncheckedCreateWithoutSeleccionInput> | Prisma.JugadorCreateWithoutSeleccionInput[] | Prisma.JugadorUncheckedCreateWithoutSeleccionInput[];
    connectOrCreate?: Prisma.JugadorCreateOrConnectWithoutSeleccionInput | Prisma.JugadorCreateOrConnectWithoutSeleccionInput[];
    createMany?: Prisma.JugadorCreateManySeleccionInputEnvelope;
    connect?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
};
export type JugadorUncheckedCreateNestedManyWithoutSeleccionInput = {
    create?: Prisma.XOR<Prisma.JugadorCreateWithoutSeleccionInput, Prisma.JugadorUncheckedCreateWithoutSeleccionInput> | Prisma.JugadorCreateWithoutSeleccionInput[] | Prisma.JugadorUncheckedCreateWithoutSeleccionInput[];
    connectOrCreate?: Prisma.JugadorCreateOrConnectWithoutSeleccionInput | Prisma.JugadorCreateOrConnectWithoutSeleccionInput[];
    createMany?: Prisma.JugadorCreateManySeleccionInputEnvelope;
    connect?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
};
export type JugadorUpdateManyWithoutSeleccionNestedInput = {
    create?: Prisma.XOR<Prisma.JugadorCreateWithoutSeleccionInput, Prisma.JugadorUncheckedCreateWithoutSeleccionInput> | Prisma.JugadorCreateWithoutSeleccionInput[] | Prisma.JugadorUncheckedCreateWithoutSeleccionInput[];
    connectOrCreate?: Prisma.JugadorCreateOrConnectWithoutSeleccionInput | Prisma.JugadorCreateOrConnectWithoutSeleccionInput[];
    upsert?: Prisma.JugadorUpsertWithWhereUniqueWithoutSeleccionInput | Prisma.JugadorUpsertWithWhereUniqueWithoutSeleccionInput[];
    createMany?: Prisma.JugadorCreateManySeleccionInputEnvelope;
    set?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
    disconnect?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
    delete?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
    connect?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
    update?: Prisma.JugadorUpdateWithWhereUniqueWithoutSeleccionInput | Prisma.JugadorUpdateWithWhereUniqueWithoutSeleccionInput[];
    updateMany?: Prisma.JugadorUpdateManyWithWhereWithoutSeleccionInput | Prisma.JugadorUpdateManyWithWhereWithoutSeleccionInput[];
    deleteMany?: Prisma.JugadorScalarWhereInput | Prisma.JugadorScalarWhereInput[];
};
export type JugadorUncheckedUpdateManyWithoutSeleccionNestedInput = {
    create?: Prisma.XOR<Prisma.JugadorCreateWithoutSeleccionInput, Prisma.JugadorUncheckedCreateWithoutSeleccionInput> | Prisma.JugadorCreateWithoutSeleccionInput[] | Prisma.JugadorUncheckedCreateWithoutSeleccionInput[];
    connectOrCreate?: Prisma.JugadorCreateOrConnectWithoutSeleccionInput | Prisma.JugadorCreateOrConnectWithoutSeleccionInput[];
    upsert?: Prisma.JugadorUpsertWithWhereUniqueWithoutSeleccionInput | Prisma.JugadorUpsertWithWhereUniqueWithoutSeleccionInput[];
    createMany?: Prisma.JugadorCreateManySeleccionInputEnvelope;
    set?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
    disconnect?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
    delete?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
    connect?: Prisma.JugadorWhereUniqueInput | Prisma.JugadorWhereUniqueInput[];
    update?: Prisma.JugadorUpdateWithWhereUniqueWithoutSeleccionInput | Prisma.JugadorUpdateWithWhereUniqueWithoutSeleccionInput[];
    updateMany?: Prisma.JugadorUpdateManyWithWhereWithoutSeleccionInput | Prisma.JugadorUpdateManyWithWhereWithoutSeleccionInput[];
    deleteMany?: Prisma.JugadorScalarWhereInput | Prisma.JugadorScalarWhereInput[];
};
export type JugadorCreateWithoutSeleccionInput = {
    nombre: string;
    edad: number;
    imagenUrl: string;
    dribbling?: number;
    velocidad?: number;
    regate?: number;
    fisico?: number;
    defensa?: number;
    pase?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type JugadorUncheckedCreateWithoutSeleccionInput = {
    id?: number;
    nombre: string;
    edad: number;
    imagenUrl: string;
    dribbling?: number;
    velocidad?: number;
    regate?: number;
    fisico?: number;
    defensa?: number;
    pase?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type JugadorCreateOrConnectWithoutSeleccionInput = {
    where: Prisma.JugadorWhereUniqueInput;
    create: Prisma.XOR<Prisma.JugadorCreateWithoutSeleccionInput, Prisma.JugadorUncheckedCreateWithoutSeleccionInput>;
};
export type JugadorCreateManySeleccionInputEnvelope = {
    data: Prisma.JugadorCreateManySeleccionInput | Prisma.JugadorCreateManySeleccionInput[];
};
export type JugadorUpsertWithWhereUniqueWithoutSeleccionInput = {
    where: Prisma.JugadorWhereUniqueInput;
    update: Prisma.XOR<Prisma.JugadorUpdateWithoutSeleccionInput, Prisma.JugadorUncheckedUpdateWithoutSeleccionInput>;
    create: Prisma.XOR<Prisma.JugadorCreateWithoutSeleccionInput, Prisma.JugadorUncheckedCreateWithoutSeleccionInput>;
};
export type JugadorUpdateWithWhereUniqueWithoutSeleccionInput = {
    where: Prisma.JugadorWhereUniqueInput;
    data: Prisma.XOR<Prisma.JugadorUpdateWithoutSeleccionInput, Prisma.JugadorUncheckedUpdateWithoutSeleccionInput>;
};
export type JugadorUpdateManyWithWhereWithoutSeleccionInput = {
    where: Prisma.JugadorScalarWhereInput;
    data: Prisma.XOR<Prisma.JugadorUpdateManyMutationInput, Prisma.JugadorUncheckedUpdateManyWithoutSeleccionInput>;
};
export type JugadorScalarWhereInput = {
    AND?: Prisma.JugadorScalarWhereInput | Prisma.JugadorScalarWhereInput[];
    OR?: Prisma.JugadorScalarWhereInput[];
    NOT?: Prisma.JugadorScalarWhereInput | Prisma.JugadorScalarWhereInput[];
    id?: Prisma.IntFilter<"Jugador"> | number;
    nombre?: Prisma.StringFilter<"Jugador"> | string;
    edad?: Prisma.IntFilter<"Jugador"> | number;
    seleccionId?: Prisma.IntFilter<"Jugador"> | number;
    imagenUrl?: Prisma.StringFilter<"Jugador"> | string;
    dribbling?: Prisma.IntFilter<"Jugador"> | number;
    velocidad?: Prisma.IntFilter<"Jugador"> | number;
    regate?: Prisma.IntFilter<"Jugador"> | number;
    fisico?: Prisma.IntFilter<"Jugador"> | number;
    defensa?: Prisma.IntFilter<"Jugador"> | number;
    pase?: Prisma.IntFilter<"Jugador"> | number;
    createdAt?: Prisma.DateTimeFilter<"Jugador"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Jugador"> | Date | string;
};
export type JugadorCreateManySeleccionInput = {
    id?: number;
    nombre: string;
    edad: number;
    imagenUrl: string;
    dribbling?: number;
    velocidad?: number;
    regate?: number;
    fisico?: number;
    defensa?: number;
    pase?: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type JugadorUpdateWithoutSeleccionInput = {
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    edad?: Prisma.IntFieldUpdateOperationsInput | number;
    imagenUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    dribbling?: Prisma.IntFieldUpdateOperationsInput | number;
    velocidad?: Prisma.IntFieldUpdateOperationsInput | number;
    regate?: Prisma.IntFieldUpdateOperationsInput | number;
    fisico?: Prisma.IntFieldUpdateOperationsInput | number;
    defensa?: Prisma.IntFieldUpdateOperationsInput | number;
    pase?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type JugadorUncheckedUpdateWithoutSeleccionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    edad?: Prisma.IntFieldUpdateOperationsInput | number;
    imagenUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    dribbling?: Prisma.IntFieldUpdateOperationsInput | number;
    velocidad?: Prisma.IntFieldUpdateOperationsInput | number;
    regate?: Prisma.IntFieldUpdateOperationsInput | number;
    fisico?: Prisma.IntFieldUpdateOperationsInput | number;
    defensa?: Prisma.IntFieldUpdateOperationsInput | number;
    pase?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type JugadorUncheckedUpdateManyWithoutSeleccionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    nombre?: Prisma.StringFieldUpdateOperationsInput | string;
    edad?: Prisma.IntFieldUpdateOperationsInput | number;
    imagenUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    dribbling?: Prisma.IntFieldUpdateOperationsInput | number;
    velocidad?: Prisma.IntFieldUpdateOperationsInput | number;
    regate?: Prisma.IntFieldUpdateOperationsInput | number;
    fisico?: Prisma.IntFieldUpdateOperationsInput | number;
    defensa?: Prisma.IntFieldUpdateOperationsInput | number;
    pase?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type JugadorSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    edad?: boolean;
    seleccionId?: boolean;
    imagenUrl?: boolean;
    dribbling?: boolean;
    velocidad?: boolean;
    regate?: boolean;
    fisico?: boolean;
    defensa?: boolean;
    pase?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    seleccion?: boolean | Prisma.SeleccionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["jugador"]>;
export type JugadorSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    edad?: boolean;
    seleccionId?: boolean;
    imagenUrl?: boolean;
    dribbling?: boolean;
    velocidad?: boolean;
    regate?: boolean;
    fisico?: boolean;
    defensa?: boolean;
    pase?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    seleccion?: boolean | Prisma.SeleccionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["jugador"]>;
export type JugadorSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nombre?: boolean;
    edad?: boolean;
    seleccionId?: boolean;
    imagenUrl?: boolean;
    dribbling?: boolean;
    velocidad?: boolean;
    regate?: boolean;
    fisico?: boolean;
    defensa?: boolean;
    pase?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    seleccion?: boolean | Prisma.SeleccionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["jugador"]>;
export type JugadorSelectScalar = {
    id?: boolean;
    nombre?: boolean;
    edad?: boolean;
    seleccionId?: boolean;
    imagenUrl?: boolean;
    dribbling?: boolean;
    velocidad?: boolean;
    regate?: boolean;
    fisico?: boolean;
    defensa?: boolean;
    pase?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type JugadorOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nombre" | "edad" | "seleccionId" | "imagenUrl" | "dribbling" | "velocidad" | "regate" | "fisico" | "defensa" | "pase" | "createdAt" | "updatedAt", ExtArgs["result"]["jugador"]>;
export type JugadorInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    seleccion?: boolean | Prisma.SeleccionDefaultArgs<ExtArgs>;
};
export type JugadorIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    seleccion?: boolean | Prisma.SeleccionDefaultArgs<ExtArgs>;
};
export type JugadorIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    seleccion?: boolean | Prisma.SeleccionDefaultArgs<ExtArgs>;
};
export type $JugadorPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Jugador";
    objects: {
        seleccion: Prisma.$SeleccionPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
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
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["jugador"]>;
    composites: {};
};
export type JugadorGetPayload<S extends boolean | null | undefined | JugadorDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$JugadorPayload, S>;
export type JugadorCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<JugadorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: JugadorCountAggregateInputType | true;
};
export interface JugadorDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Jugador'];
        meta: {
            name: 'Jugador';
        };
    };
    findUnique<T extends JugadorFindUniqueArgs>(args: Prisma.SelectSubset<T, JugadorFindUniqueArgs<ExtArgs>>): Prisma.Prisma__JugadorClient<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends JugadorFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, JugadorFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__JugadorClient<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends JugadorFindFirstArgs>(args?: Prisma.SelectSubset<T, JugadorFindFirstArgs<ExtArgs>>): Prisma.Prisma__JugadorClient<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends JugadorFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, JugadorFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__JugadorClient<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends JugadorFindManyArgs>(args?: Prisma.SelectSubset<T, JugadorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends JugadorCreateArgs>(args: Prisma.SelectSubset<T, JugadorCreateArgs<ExtArgs>>): Prisma.Prisma__JugadorClient<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends JugadorCreateManyArgs>(args?: Prisma.SelectSubset<T, JugadorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends JugadorCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, JugadorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends JugadorDeleteArgs>(args: Prisma.SelectSubset<T, JugadorDeleteArgs<ExtArgs>>): Prisma.Prisma__JugadorClient<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends JugadorUpdateArgs>(args: Prisma.SelectSubset<T, JugadorUpdateArgs<ExtArgs>>): Prisma.Prisma__JugadorClient<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends JugadorDeleteManyArgs>(args?: Prisma.SelectSubset<T, JugadorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends JugadorUpdateManyArgs>(args: Prisma.SelectSubset<T, JugadorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends JugadorUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, JugadorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends JugadorUpsertArgs>(args: Prisma.SelectSubset<T, JugadorUpsertArgs<ExtArgs>>): Prisma.Prisma__JugadorClient<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends JugadorCountArgs>(args?: Prisma.Subset<T, JugadorCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], JugadorCountAggregateOutputType> : number>;
    aggregate<T extends JugadorAggregateArgs>(args: Prisma.Subset<T, JugadorAggregateArgs>): Prisma.PrismaPromise<GetJugadorAggregateType<T>>;
    groupBy<T extends JugadorGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: JugadorGroupByArgs['orderBy'];
    } : {
        orderBy?: JugadorGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, JugadorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetJugadorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: JugadorFieldRefs;
}
export interface Prisma__JugadorClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    seleccion<T extends Prisma.SeleccionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SeleccionDefaultArgs<ExtArgs>>): Prisma.Prisma__SeleccionClient<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface JugadorFieldRefs {
    readonly id: Prisma.FieldRef<"Jugador", 'Int'>;
    readonly nombre: Prisma.FieldRef<"Jugador", 'String'>;
    readonly edad: Prisma.FieldRef<"Jugador", 'Int'>;
    readonly seleccionId: Prisma.FieldRef<"Jugador", 'Int'>;
    readonly imagenUrl: Prisma.FieldRef<"Jugador", 'String'>;
    readonly dribbling: Prisma.FieldRef<"Jugador", 'Int'>;
    readonly velocidad: Prisma.FieldRef<"Jugador", 'Int'>;
    readonly regate: Prisma.FieldRef<"Jugador", 'Int'>;
    readonly fisico: Prisma.FieldRef<"Jugador", 'Int'>;
    readonly defensa: Prisma.FieldRef<"Jugador", 'Int'>;
    readonly pase: Prisma.FieldRef<"Jugador", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"Jugador", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Jugador", 'DateTime'>;
}
export type JugadorFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
    where: Prisma.JugadorWhereUniqueInput;
};
export type JugadorFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
    where: Prisma.JugadorWhereUniqueInput;
};
export type JugadorFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
    where?: Prisma.JugadorWhereInput;
    orderBy?: Prisma.JugadorOrderByWithRelationInput | Prisma.JugadorOrderByWithRelationInput[];
    cursor?: Prisma.JugadorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.JugadorScalarFieldEnum | Prisma.JugadorScalarFieldEnum[];
};
export type JugadorFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
    where?: Prisma.JugadorWhereInput;
    orderBy?: Prisma.JugadorOrderByWithRelationInput | Prisma.JugadorOrderByWithRelationInput[];
    cursor?: Prisma.JugadorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.JugadorScalarFieldEnum | Prisma.JugadorScalarFieldEnum[];
};
export type JugadorFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
    where?: Prisma.JugadorWhereInput;
    orderBy?: Prisma.JugadorOrderByWithRelationInput | Prisma.JugadorOrderByWithRelationInput[];
    cursor?: Prisma.JugadorWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.JugadorScalarFieldEnum | Prisma.JugadorScalarFieldEnum[];
};
export type JugadorCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.JugadorCreateInput, Prisma.JugadorUncheckedCreateInput>;
};
export type JugadorCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.JugadorCreateManyInput | Prisma.JugadorCreateManyInput[];
};
export type JugadorCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    data: Prisma.JugadorCreateManyInput | Prisma.JugadorCreateManyInput[];
    include?: Prisma.JugadorIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type JugadorUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.JugadorUpdateInput, Prisma.JugadorUncheckedUpdateInput>;
    where: Prisma.JugadorWhereUniqueInput;
};
export type JugadorUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.JugadorUpdateManyMutationInput, Prisma.JugadorUncheckedUpdateManyInput>;
    where?: Prisma.JugadorWhereInput;
    limit?: number;
};
export type JugadorUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.JugadorUpdateManyMutationInput, Prisma.JugadorUncheckedUpdateManyInput>;
    where?: Prisma.JugadorWhereInput;
    limit?: number;
    include?: Prisma.JugadorIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type JugadorUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
    where: Prisma.JugadorWhereUniqueInput;
    create: Prisma.XOR<Prisma.JugadorCreateInput, Prisma.JugadorUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.JugadorUpdateInput, Prisma.JugadorUncheckedUpdateInput>;
};
export type JugadorDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
    where: Prisma.JugadorWhereUniqueInput;
};
export type JugadorDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.JugadorWhereInput;
    limit?: number;
};
export type JugadorDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.JugadorSelect<ExtArgs> | null;
    omit?: Prisma.JugadorOmit<ExtArgs> | null;
    include?: Prisma.JugadorInclude<ExtArgs> | null;
};
export {};
