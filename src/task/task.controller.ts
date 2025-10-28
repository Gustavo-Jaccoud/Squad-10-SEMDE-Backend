import {Controller, Get, Post, Body, Put, Param, Delete, Req} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dtos/create.task.dto';
import { UpdateTaskDto } from './dtos/update.task.dto';
import { ApiResponse } from 'src/common/dtos/response.dto';
import { Roles } from 'src/auth/decorators/roles.decorator';


@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Roles('ADVISOR')
  @Post()
  async create(@Body() createTaskDto: CreateTaskDto, @Req() req) {
    if (!req.user) {
      throw new Error('User not found on request');
    }
    const task = await this.taskService.create(createTaskDto, req.user.id);
    return new ApiResponse('Task created successfully', task, 201);
  }

  @Get()
  async getAll() {
    const tasks = await this.taskService.getAll();
    return new ApiResponse('Tasks retrieved successfully', tasks);
  }

  @Get('cordinates')
  async getCordinates() {
    const cordinates = await this.taskService.getAllCoordinates();
    return new ApiResponse('Task coordinates retrieved successfully', cordinates);
  }
  
  @Get(':id')
  async getById(@Param('id') id: string) {
    const task = await this.taskService.getById(id);
    return new ApiResponse('Task retrieved successfully', task);
  }

  

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto,
  ) {
    const task = await this.taskService.update(id, updateTaskDto);
    return new ApiResponse('Task updated successfully', task);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.taskService.remove(id);
    return new ApiResponse('Task deleted successfully', [], 204);
  }
}
