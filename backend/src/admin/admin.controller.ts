import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards } from '@nestjs/common'
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger'
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard'
import { AdminGuard } from '../common/guards/admin.guard'
import { AdminService, CreateProductDto, UpdateProductDto, UpdateOrderStatusDto } from './admin.service'

@ApiTags('Admin')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, AdminGuard)
@Controller('admin')
export class AdminController {
  constructor(private adminService: AdminService) {}

  // ===== DASHBOARD =====
  @Get('dashboard')
  getDashboard() {
    return this.adminService.getDashboard()
  }

  // ===== MAHSULOTLAR =====
  @Get('products')
  getProducts() {
    return this.adminService.findAllProducts()
  }

  @Post('products')
  createProduct(@Body() dto: CreateProductDto) {
    return this.adminService.createProduct(dto)
  }

  @Put('products/:id')
  updateProduct(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    return this.adminService.updateProduct(id, dto)
  }

  @Delete('products/:id')
  deleteProduct(@Param('id') id: string) {
    return this.adminService.deleteProduct(id)
  }

  // ===== BUYURTMALAR =====
  @Get('orders')
  getOrders() {
    return this.adminService.findAllOrders()
  }

  @Put('orders/:id/status')
  updateOrderStatus(@Param('id') id: string, @Body() dto: UpdateOrderStatusDto) {
    return this.adminService.updateOrderStatus(id, dto)
  }

  // ===== PLANLAR =====
  @Get('plans')
  getPlans() {
    return this.adminService.findAllPlans()
  }

  @Delete('plans/:id')
  deletePlan(@Param('id') id: string) {
    return this.adminService.deletePlan(id)
  }

  // ===== FOYDALANUVCHILAR =====
  @Get('users')
  getUsers() {
    return this.adminService.findAllUsers()
  }

  @Put('users/:id/role')
  updateUserRole(@Param('id') id: string, @Body('role') role: string) {
    return this.adminService.updateUserRole(id, role)
  }
}