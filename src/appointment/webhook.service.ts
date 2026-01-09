import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class WebhookService {
  async sendAppointmentBooked(data: any) {
    await axios.post('http://localhost:3000/webhook', {
      event: 'APPOINTMENT_BOOKED',
      payload: data,
    });
  }
}
