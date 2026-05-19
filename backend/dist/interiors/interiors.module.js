"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InteriorsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const interior_style_entity_1 = require("./interior-style.entity");
const recommendation_entity_1 = require("./recommendation.entity");
const interiors_service_1 = require("./interiors.service");
const interiors_controller_1 = require("./interiors.controller");
let InteriorsModule = class InteriorsModule {
};
exports.InteriorsModule = InteriorsModule;
exports.InteriorsModule = InteriorsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([interior_style_entity_1.InteriorStyle, recommendation_entity_1.Recommendation])],
        providers: [interiors_service_1.InteriorsService],
        controllers: [interiors_controller_1.InteriorsController],
    })
], InteriorsModule);
//# sourceMappingURL=interiors.module.js.map