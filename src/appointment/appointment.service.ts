import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';
import { AppointmentGateway } from './appointment.gateway';
import { WebhookService } from './webhook.service';

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(Appointment)
    private appointmentRepo: Repository<Appointment>,
    private appointmentGateway: AppointmentGateway,
    private webhookService: WebhookService,
  ) {}

  async bookAppointment(data: any) {
    const appointment = this.appointmentRepo.create(data);
    const savedAppointment = await this.appointmentRepo.save(appointment);

    //  WebSocket notification
    this.appointmentGateway.notifyAppointmentBooked(savedAppointment);

    // Webhook notification
    await this.webhookService.sendAppointmentBooked(savedAppointment);

    return savedAppointment;
  }

  findAllAppointments() {
    return this.appointmentRepo.find();
  }
}

