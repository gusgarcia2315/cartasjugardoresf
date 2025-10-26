import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SeleccionModel = runtime.Types.Result.DefaultSelection<Prisma.$SeleccionPayload>;
export type AggregateSeleccion = {
    _count: SeleccionCountAggregateOutputType | null;
    _avg: SeleccionAvgAggregateOutputType | null;
    _sum: SeleccionSumAggregateOutputType | null;
    _min: SeleccionMinAggregateOutputType | null;
    _max: SeleccionMaxAggregateOutputType | null;
};
export type SeleccionAvgAggregateOutputType = {
    id: number | null;
    campeonatosMundiales: number | null;
};
export type SeleccionSumAggregateOutputType = {
    id: number | null;
    campeonatosMundiales: number | null;
};
export type SeleccionMinAggregateOutputType = {
    id: number | null;
    pais: string | null;
    confederacion: string | null;
    campeonatosMundiales: number | null;
    escudoUrl: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SeleccionMaxAggregateOutputType = {
    id: number | null;
    pais: string | null;
    confederacion: string | null;
    campeonatosMundiales: number | null;
    escudoUrl: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SeleccionCountAggregateOutputType = {
    id: number;
    pais: number;
    confederacion: number;
    campeonatosMundiales: number;
    escudoUrl: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SeleccionAvgAggregateInputType = {
    id?: true;
    campeonatosMundiales?: true;
};
export type SeleccionSumAggregateInputType = {
    id?: true;
    campeonatosMundiales?: true;
};
export type SeleccionMinAggregateInputType = {
    id?: true;
    pais?: true;
    confederacion?: true;
    campeonatosMundiales?: true;
    escudoUrl?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SeleccionMaxAggregateInputType = {
    id?: true;
    pais?: true;
    confederacion?: true;
    campeonatosMundiales?: true;
    escudoUrl?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SeleccionCountAggregateInputType = {
    id?: true;
    pais?: true;
    confederacion?: true;
    campeonatosMundiales?: true;
    escudoUrl?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SeleccionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SeleccionWhereInput;
    orderBy?: Prisma.SeleccionOrderByWithRelationInput | Prisma.SeleccionOrderByWithRelationInput[];
    cursor?: Prisma.SeleccionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SeleccionCountAggregateInputType;
    _avg?: SeleccionAvgAggregateInputType;
    _sum?: SeleccionSumAggregateInputType;
    _min?: SeleccionMinAggregateInputType;
    _max?: SeleccionMaxAggregateInputType;
};
export type GetSeleccionAggregateType<T extends SeleccionAggregateArgs> = {
    [P in keyof T & keyof AggregateSeleccion]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSeleccion[P]> : Prisma.GetScalarType<T[P], AggregateSeleccion[P]>;
};
export type SeleccionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SeleccionWhereInput;
    orderBy?: Prisma.SeleccionOrderByWithAggregationInput | Prisma.SeleccionOrderByWithAggregationInput[];
    by: Prisma.SeleccionScalarFieldEnum[] | Prisma.SeleccionScalarFieldEnum;
    having?: Prisma.SeleccionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SeleccionCountAggregateInputType | true;
    _avg?: SeleccionAvgAggregateInputType;
    _sum?: SeleccionSumAggregateInputType;
    _min?: SeleccionMinAggregateInputType;
    _max?: SeleccionMaxAggregateInputType;
};
export type SeleccionGroupByOutputType = {
    id: number;
    pais: string;
    confederacion: string;
    campeonatosMundiales: number;
    escudoUrl: string;
    createdAt: Date;
    updatedAt: Date;
    _count: SeleccionCountAggregateOutputType | null;
    _avg: SeleccionAvgAggregateOutputType | null;
    _sum: SeleccionSumAggregateOutputType | null;
    _min: SeleccionMinAggregateOutputType | null;
    _max: SeleccionMaxAggregateOutputType | null;
};
type GetSeleccionGroupByPayload<T extends SeleccionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SeleccionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SeleccionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SeleccionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SeleccionGroupByOutputType[P]>;
}>>;
export type SeleccionWhereInput = {
    AND?: Prisma.SeleccionWhereInput | Prisma.SeleccionWhereInput[];
    OR?: Prisma.SeleccionWhereInput[];
    NOT?: Prisma.SeleccionWhereInput | Prisma.SeleccionWhereInput[];
    id?: Prisma.IntFilter<"Seleccion"> | number;
    pais?: Prisma.StringFilter<"Seleccion"> | string;
    confederacion?: Prisma.StringFilter<"Seleccion"> | string;
    campeonatosMundiales?: Prisma.IntFilter<"Seleccion"> | number;
    escudoUrl?: Prisma.StringFilter<"Seleccion"> | string;
    createdAt?: Prisma.DateTimeFilter<"Seleccion"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Seleccion"> | Date | string;
    jugadores?: Prisma.JugadorListRelationFilter;
};
export type SeleccionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    pais?: Prisma.SortOrder;
    confederacion?: Prisma.SortOrder;
    campeonatosMundiales?: Prisma.SortOrder;
    escudoUrl?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    jugadores?: Prisma.JugadorOrderByRelationAggregateInput;
};
export type SeleccionWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    pais?: string;
    AND?: Prisma.SeleccionWhereInput | Prisma.SeleccionWhereInput[];
    OR?: Prisma.SeleccionWhereInput[];
    NOT?: Prisma.SeleccionWhereInput | Prisma.SeleccionWhereInput[];
    confederacion?: Prisma.StringFilter<"Seleccion"> | string;
    campeonatosMundiales?: Prisma.IntFilter<"Seleccion"> | number;
    escudoUrl?: Prisma.StringFilter<"Seleccion"> | string;
    createdAt?: Prisma.DateTimeFilter<"Seleccion"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Seleccion"> | Date | string;
    jugadores?: Prisma.JugadorListRelationFilter;
}, "id" | "pais">;
export type SeleccionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    pais?: Prisma.SortOrder;
    confederacion?: Prisma.SortOrder;
    campeonatosMundiales?: Prisma.SortOrder;
    escudoUrl?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SeleccionCountOrderByAggregateInput;
    _avg?: Prisma.SeleccionAvgOrderByAggregateInput;
    _max?: Prisma.SeleccionMaxOrderByAggregateInput;
    _min?: Prisma.SeleccionMinOrderByAggregateInput;
    _sum?: Prisma.SeleccionSumOrderByAggregateInput;
};
export type SeleccionScalarWhereWithAggregatesInput = {
    AND?: Prisma.SeleccionScalarWhereWithAggregatesInput | Prisma.SeleccionScalarWhereWithAggregatesInput[];
    OR?: Prisma.SeleccionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SeleccionScalarWhereWithAggregatesInput | Prisma.SeleccionScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Seleccion"> | number;
    pais?: Prisma.StringWithAggregatesFilter<"Seleccion"> | string;
    confederacion?: Prisma.StringWithAggregatesFilter<"Seleccion"> | string;
    campeonatosMundiales?: Prisma.IntWithAggregatesFilter<"Seleccion"> | number;
    escudoUrl?: Prisma.StringWithAggregatesFilter<"Seleccion"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Seleccion"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Seleccion"> | Date | string;
};
export type SeleccionCreateInput = {
    pais: string;
    confederacion: string;
    campeonatosMundiales?: number;
    escudoUrl: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    jugadores?: Prisma.JugadorCreateNestedManyWithoutSeleccionInput;
};
export type SeleccionUncheckedCreateInput = {
    id?: number;
    pais: string;
    confederacion: string;
    campeonatosMundiales?: number;
    escudoUrl: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    jugadores?: Prisma.JugadorUncheckedCreateNestedManyWithoutSeleccionInput;
};
export type SeleccionUpdateInput = {
    pais?: Prisma.StringFieldUpdateOperationsInput | string;
    confederacion?: Prisma.StringFieldUpdateOperationsInput | string;
    campeonatosMundiales?: Prisma.IntFieldUpdateOperationsInput | number;
    escudoUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    jugadores?: Prisma.JugadorUpdateManyWithoutSeleccionNestedInput;
};
export type SeleccionUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    pais?: Prisma.StringFieldUpdateOperationsInput | string;
    confederacion?: Prisma.StringFieldUpdateOperationsInput | string;
    campeonatosMundiales?: Prisma.IntFieldUpdateOperationsInput | number;
    escudoUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    jugadores?: Prisma.JugadorUncheckedUpdateManyWithoutSeleccionNestedInput;
};
export type SeleccionCreateManyInput = {
    id?: number;
    pais: string;
    confederacion: string;
    campeonatosMundiales?: number;
    escudoUrl: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SeleccionUpdateManyMutationInput = {
    pais?: Prisma.StringFieldUpdateOperationsInput | string;
    confederacion?: Prisma.StringFieldUpdateOperationsInput | string;
    campeonatosMundiales?: Prisma.IntFieldUpdateOperationsInput | number;
    escudoUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SeleccionUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    pais?: Prisma.StringFieldUpdateOperationsInput | string;
    confederacion?: Prisma.StringFieldUpdateOperationsInput | string;
    campeonatosMundiales?: Prisma.IntFieldUpdateOperationsInput | number;
    escudoUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SeleccionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pais?: Prisma.SortOrder;
    confederacion?: Prisma.SortOrder;
    campeonatosMundiales?: Prisma.SortOrder;
    escudoUrl?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SeleccionAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campeonatosMundiales?: Prisma.SortOrder;
};
export type SeleccionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pais?: Prisma.SortOrder;
    confederacion?: Prisma.SortOrder;
    campeonatosMundiales?: Prisma.SortOrder;
    escudoUrl?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SeleccionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    pais?: Prisma.SortOrder;
    confederacion?: Prisma.SortOrder;
    campeonatosMundiales?: Prisma.SortOrder;
    escudoUrl?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SeleccionSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    campeonatosMundiales?: Prisma.SortOrder;
};
export type SeleccionScalarRelationFilter = {
    is?: Prisma.SeleccionWhereInput;
    isNot?: Prisma.SeleccionWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type SeleccionCreateNestedOneWithoutJugadoresInput = {
    create?: Prisma.XOR<Prisma.SeleccionCreateWithoutJugadoresInput, Prisma.SeleccionUncheckedCreateWithoutJugadoresInput>;
    connectOrCreate?: Prisma.SeleccionCreateOrConnectWithoutJugadoresInput;
    connect?: Prisma.SeleccionWhereUniqueInput;
};
export type SeleccionUpdateOneRequiredWithoutJugadoresNestedInput = {
    create?: Prisma.XOR<Prisma.SeleccionCreateWithoutJugadoresInput, Prisma.SeleccionUncheckedCreateWithoutJugadoresInput>;
    connectOrCreate?: Prisma.SeleccionCreateOrConnectWithoutJugadoresInput;
    upsert?: Prisma.SeleccionUpsertWithoutJugadoresInput;
    connect?: Prisma.SeleccionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SeleccionUpdateToOneWithWhereWithoutJugadoresInput, Prisma.SeleccionUpdateWithoutJugadoresInput>, Prisma.SeleccionUncheckedUpdateWithoutJugadoresInput>;
};
export type SeleccionCreateWithoutJugadoresInput = {
    pais: string;
    confederacion: string;
    campeonatosMundiales?: number;
    escudoUrl: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SeleccionUncheckedCreateWithoutJugadoresInput = {
    id?: number;
    pais: string;
    confederacion: string;
    campeonatosMundiales?: number;
    escudoUrl: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SeleccionCreateOrConnectWithoutJugadoresInput = {
    where: Prisma.SeleccionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SeleccionCreateWithoutJugadoresInput, Prisma.SeleccionUncheckedCreateWithoutJugadoresInput>;
};
export type SeleccionUpsertWithoutJugadoresInput = {
    update: Prisma.XOR<Prisma.SeleccionUpdateWithoutJugadoresInput, Prisma.SeleccionUncheckedUpdateWithoutJugadoresInput>;
    create: Prisma.XOR<Prisma.SeleccionCreateWithoutJugadoresInput, Prisma.SeleccionUncheckedCreateWithoutJugadoresInput>;
    where?: Prisma.SeleccionWhereInput;
};
export type SeleccionUpdateToOneWithWhereWithoutJugadoresInput = {
    where?: Prisma.SeleccionWhereInput;
    data: Prisma.XOR<Prisma.SeleccionUpdateWithoutJugadoresInput, Prisma.SeleccionUncheckedUpdateWithoutJugadoresInput>;
};
export type SeleccionUpdateWithoutJugadoresInput = {
    pais?: Prisma.StringFieldUpdateOperationsInput | string;
    confederacion?: Prisma.StringFieldUpdateOperationsInput | string;
    campeonatosMundiales?: Prisma.IntFieldUpdateOperationsInput | number;
    escudoUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SeleccionUncheckedUpdateWithoutJugadoresInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    pais?: Prisma.StringFieldUpdateOperationsInput | string;
    confederacion?: Prisma.StringFieldUpdateOperationsInput | string;
    campeonatosMundiales?: Prisma.IntFieldUpdateOperationsInput | number;
    escudoUrl?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SeleccionCountOutputType = {
    jugadores: number;
};
export type SeleccionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    jugadores?: boolean | SeleccionCountOutputTypeCountJugadoresArgs;
};
export type SeleccionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionCountOutputTypeSelect<ExtArgs> | null;
};
export type SeleccionCountOutputTypeCountJugadoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.JugadorWhereInput;
};
export type SeleccionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    pais?: boolean;
    confederacion?: boolean;
    campeonatosMundiales?: boolean;
    escudoUrl?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    jugadores?: boolean | Prisma.Seleccion$jugadoresArgs<ExtArgs>;
    _count?: boolean | Prisma.SeleccionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["seleccion"]>;
export type SeleccionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    pais?: boolean;
    confederacion?: boolean;
    campeonatosMundiales?: boolean;
    escudoUrl?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["seleccion"]>;
export type SeleccionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    pais?: boolean;
    confederacion?: boolean;
    campeonatosMundiales?: boolean;
    escudoUrl?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["seleccion"]>;
export type SeleccionSelectScalar = {
    id?: boolean;
    pais?: boolean;
    confederacion?: boolean;
    campeonatosMundiales?: boolean;
    escudoUrl?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SeleccionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "pais" | "confederacion" | "campeonatosMundiales" | "escudoUrl" | "createdAt" | "updatedAt", ExtArgs["result"]["seleccion"]>;
export type SeleccionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    jugadores?: boolean | Prisma.Seleccion$jugadoresArgs<ExtArgs>;
    _count?: boolean | Prisma.SeleccionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SeleccionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type SeleccionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $SeleccionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Seleccion";
    objects: {
        jugadores: Prisma.$JugadorPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        pais: string;
        confederacion: string;
        campeonatosMundiales: number;
        escudoUrl: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["seleccion"]>;
    composites: {};
};
export type SeleccionGetPayload<S extends boolean | null | undefined | SeleccionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SeleccionPayload, S>;
export type SeleccionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SeleccionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SeleccionCountAggregateInputType | true;
};
export interface SeleccionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Seleccion'];
        meta: {
            name: 'Seleccion';
        };
    };
    findUnique<T extends SeleccionFindUniqueArgs>(args: Prisma.SelectSubset<T, SeleccionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SeleccionClient<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SeleccionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SeleccionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SeleccionClient<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SeleccionFindFirstArgs>(args?: Prisma.SelectSubset<T, SeleccionFindFirstArgs<ExtArgs>>): Prisma.Prisma__SeleccionClient<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SeleccionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SeleccionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SeleccionClient<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SeleccionFindManyArgs>(args?: Prisma.SelectSubset<T, SeleccionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SeleccionCreateArgs>(args: Prisma.SelectSubset<T, SeleccionCreateArgs<ExtArgs>>): Prisma.Prisma__SeleccionClient<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SeleccionCreateManyArgs>(args?: Prisma.SelectSubset<T, SeleccionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SeleccionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SeleccionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SeleccionDeleteArgs>(args: Prisma.SelectSubset<T, SeleccionDeleteArgs<ExtArgs>>): Prisma.Prisma__SeleccionClient<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SeleccionUpdateArgs>(args: Prisma.SelectSubset<T, SeleccionUpdateArgs<ExtArgs>>): Prisma.Prisma__SeleccionClient<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SeleccionDeleteManyArgs>(args?: Prisma.SelectSubset<T, SeleccionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SeleccionUpdateManyArgs>(args: Prisma.SelectSubset<T, SeleccionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SeleccionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SeleccionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SeleccionUpsertArgs>(args: Prisma.SelectSubset<T, SeleccionUpsertArgs<ExtArgs>>): Prisma.Prisma__SeleccionClient<runtime.Types.Result.GetResult<Prisma.$SeleccionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SeleccionCountArgs>(args?: Prisma.Subset<T, SeleccionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SeleccionCountAggregateOutputType> : number>;
    aggregate<T extends SeleccionAggregateArgs>(args: Prisma.Subset<T, SeleccionAggregateArgs>): Prisma.PrismaPromise<GetSeleccionAggregateType<T>>;
    groupBy<T extends SeleccionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SeleccionGroupByArgs['orderBy'];
    } : {
        orderBy?: SeleccionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SeleccionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSeleccionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SeleccionFieldRefs;
}
export interface Prisma__SeleccionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    jugadores<T extends Prisma.Seleccion$jugadoresArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Seleccion$jugadoresArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$JugadorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SeleccionFieldRefs {
    readonly id: Prisma.FieldRef<"Seleccion", 'Int'>;
    readonly pais: Prisma.FieldRef<"Seleccion", 'String'>;
    readonly confederacion: Prisma.FieldRef<"Seleccion", 'String'>;
    readonly campeonatosMundiales: Prisma.FieldRef<"Seleccion", 'Int'>;
    readonly escudoUrl: Prisma.FieldRef<"Seleccion", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Seleccion", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Seleccion", 'DateTime'>;
}
export type SeleccionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
    where: Prisma.SeleccionWhereUniqueInput;
};
export type SeleccionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
    where: Prisma.SeleccionWhereUniqueInput;
};
export type SeleccionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
    where?: Prisma.SeleccionWhereInput;
    orderBy?: Prisma.SeleccionOrderByWithRelationInput | Prisma.SeleccionOrderByWithRelationInput[];
    cursor?: Prisma.SeleccionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SeleccionScalarFieldEnum | Prisma.SeleccionScalarFieldEnum[];
};
export type SeleccionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
    where?: Prisma.SeleccionWhereInput;
    orderBy?: Prisma.SeleccionOrderByWithRelationInput | Prisma.SeleccionOrderByWithRelationInput[];
    cursor?: Prisma.SeleccionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SeleccionScalarFieldEnum | Prisma.SeleccionScalarFieldEnum[];
};
export type SeleccionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
    where?: Prisma.SeleccionWhereInput;
    orderBy?: Prisma.SeleccionOrderByWithRelationInput | Prisma.SeleccionOrderByWithRelationInput[];
    cursor?: Prisma.SeleccionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SeleccionScalarFieldEnum | Prisma.SeleccionScalarFieldEnum[];
};
export type SeleccionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SeleccionCreateInput, Prisma.SeleccionUncheckedCreateInput>;
};
export type SeleccionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SeleccionCreateManyInput | Prisma.SeleccionCreateManyInput[];
};
export type SeleccionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    data: Prisma.SeleccionCreateManyInput | Prisma.SeleccionCreateManyInput[];
};
export type SeleccionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SeleccionUpdateInput, Prisma.SeleccionUncheckedUpdateInput>;
    where: Prisma.SeleccionWhereUniqueInput;
};
export type SeleccionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SeleccionUpdateManyMutationInput, Prisma.SeleccionUncheckedUpdateManyInput>;
    where?: Prisma.SeleccionWhereInput;
    limit?: number;
};
export type SeleccionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SeleccionUpdateManyMutationInput, Prisma.SeleccionUncheckedUpdateManyInput>;
    where?: Prisma.SeleccionWhereInput;
    limit?: number;
};
export type SeleccionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
    where: Prisma.SeleccionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SeleccionCreateInput, Prisma.SeleccionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SeleccionUpdateInput, Prisma.SeleccionUncheckedUpdateInput>;
};
export type SeleccionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
    where: Prisma.SeleccionWhereUniqueInput;
};
export type SeleccionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SeleccionWhereInput;
    limit?: number;
};
export type Seleccion$jugadoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SeleccionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SeleccionSelect<ExtArgs> | null;
    omit?: Prisma.SeleccionOmit<ExtArgs> | null;
    include?: Prisma.SeleccionInclude<ExtArgs> | null;
};
export {};
