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
exports.InteriorStyle = void 0;
const typeorm_1 = require("typeorm");
const house_plan_entity_1 = require("../plans/house-plan.entity");
const recommendation_entity_1 = require("./recommendation.entity");
let InteriorStyle = class InteriorStyle {
};
exports.InteriorStyle = InteriorStyle;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], InteriorStyle.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], InteriorStyle.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", String)
], InteriorStyle.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], InteriorStyle.prototype, "images", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'primary_color', nullable: true }),
    __metadata("design:type", String)
], InteriorStyle.prototype, "primaryColor", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'accent_color', nullable: true }),
    __metadata("design:type", String)
], InteriorStyle.prototype, "accentColor", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'simple-array', nullable: true }),
    __metadata("design:type", Array)
], InteriorStyle.prototype, "tags", void 0);
__decorate([
    (0, typeorm_1.Column)({ default: true }),
    __metadata("design:type", Boolean)
], InteriorStyle.prototype, "isActive", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => house_plan_entity_1.HousePlan, plan => plan.styles, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'plan_id' }),
    __metadata("design:type", house_plan_entity_1.HousePlan)
], InteriorStyle.prototype, "plan", void 0);
__decorate([
    (0, typeorm_1.Column)({ name: 'plan_id', nullable: true }),
    __metadata("design:type", String)
], InteriorStyle.prototype, "planId", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => recommendation_entity_1.Recommendation, r => r.style),
    __metadata("design:type", Array)
], InteriorStyle.prototype, "recommendations", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ name: 'created_at' }),
    __metadata("design:type", Date)
], InteriorStyle.prototype, "createdAt", void 0);
exports.InteriorStyle = InteriorStyle = __decorate([
    (0, typeorm_1.Entity)('interior_styles')
], InteriorStyle);
//# sourceMappingURL=interior-style.entity.js.map