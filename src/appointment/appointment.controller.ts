import { Controller, Post, Get, Body } from '@nestjs/common';
import { AppointmentService } from './appointment.service';

@Controller('appointments')
export class AppointmentController {
  constructor(private readonly service: AppointmentService) {}

  @Post()
  bookAppointment(@Body() body: any) {
    return this.service.bookAppointment(body);
  }

  @Get()
  getAllAppointments() {
    return this.service.findAllAppointments();
  }
}
