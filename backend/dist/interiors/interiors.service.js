"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InteriorsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const interior_style_entity_1 = require("./interior-style.entity");
let InteriorsService = class InteriorsService {
    constructor(repo) {
        this.repo = repo;
    }
    findAll(planId) {
        const where = { isActive: true };
        if (planId)
            where.planId = planId;
        return this.repo.find({ where, order: { createdAt: 'ASC' } });
    }
    async findOne(id) {
        const style = await this.repo.findOne({ where: { id } });
        if (!style)
            throw new common_1.NotFoundException('Interer topilmadi');
        return style;
    }
};
exports.InteriorsService = InteriorsService;
exports.InteriorsService = InteriorsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(interior_style_entity_1.InteriorStyle)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], InteriorsService);
//# sourceMappingURL=interiors.service.js.map