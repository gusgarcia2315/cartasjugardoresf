"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateJugadoreDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_jugadore_dto_1 = require("./create-jugadore.dto");
class UpdateJugadoreDto extends (0, mapped_types_1.PartialType)(create_jugadore_dto_1.CreateJugadoreDto) {
}
exports.UpdateJugadoreDto = UpdateJugadoreDto;
//# sourceMappingURL=update-jugadore.dto.js.map