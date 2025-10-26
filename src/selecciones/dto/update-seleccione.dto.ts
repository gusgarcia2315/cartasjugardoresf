import { PartialType } from '@nestjs/mapped-types';
import { CreateSeleccioneDto } from './create-seleccione.dto';

export class UpdateSeleccioneDto extends PartialType(CreateSeleccioneDto) {}
