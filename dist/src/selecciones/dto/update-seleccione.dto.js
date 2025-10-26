"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSeleccioneDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_seleccione_dto_1 = require("./create-seleccione.dto");
class UpdateSeleccioneDto extends (0, mapped_types_1.PartialType)(create_seleccione_dto_1.CreateSeleccioneDto) {
}
exports.UpdateSeleccioneDto = UpdateSeleccioneDto;
//# sourceMappingURL=update-seleccione.dto.js.map