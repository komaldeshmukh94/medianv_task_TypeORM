import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Appointment } from './appointment.entity';
import { AppointmentService } from './appointment.service';
import { AppointmentController } from './appointment.controller';
import { AppointmentGateway } from './appointment.gateway';
import { WebhookService } from './webhook.service';

@Module({
  imports: [TypeOrmModule.forFeature([Appointment])],
  providers: [AppointmentService,AppointmentGateway, WebhookService,],
  controllers: [AppointmentController],
})
export class AppointmentModule {}

