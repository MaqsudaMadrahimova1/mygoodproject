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
Object.defineProperty(exports, "__esModule", { value: true });
exports.HousePlan = void 0;
const typeorm_1 = require("typeorm");
const interior_style_entity_1 = require("../interiors/interior-style.entity");
let HousePlan = class HousePlan {
};
exports.HousePlan = HousePlan;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], HousePlan.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: 'kvartira' }),
    __metadata("design:type", String)
], HousePlan.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], HousePlan.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'area_m2', type: 'decimal', precision: 6, scale: 2, nullable: true }),
    __metadata("design:type", Number)
], HousePlan.prototype, "areaM2", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], HousePlan.prototype, "rooms", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], HousePlan.prototype, "floors", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'land_area', type: 'decimal', nullable: true }),
    __metadata("design:type", Number)
], HousePlan.prototype, "landArea", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', nullable: true }),
    __metadata("design:type", Number)
], HousePlan.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", Number)
], HousePlan.prototype, "bathrooms", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'image_url', nullable: true }),
    __metadata("design:type", String)
], HousePlan.prototype, "imageUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], HousePlan.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], HousePlan.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], HousePlan.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => interior_style_entity_1.InteriorStyle, s => s.plan),
    __metadata("design:type", Array)
], HousePlan.prototype, "styles", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], HousePlan.prototype, "createdAt", void 0);
exports.HousePlan = HousePlan = __decorate([
    (0, typeorm_1.Entity)('house_plans')
], HousePlan);
//# sourceMappingURL=house-plan.entity.js.map