import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @InjectDataSource() private dataSource: DataSource,
  ) {}

  @Get()
  getHello(): object {
    return { 
      message: 'Welcome to Kamutwa Post Health Center Homecare API',
      status: 'operational'
    };
  }

  @Get('health/db')
  async checkDatabase() {
    try {
      await this.dataSource.query('SELECT 1');
      return { database: 'connected', timestamp: new Date().toISOString() };
    } catch (error) {
      return { database: 'disconnected', error: error.message };
    }
  }
}