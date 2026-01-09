import {
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({ cors: true })
export class AppointmentGateway {
  @WebSocketServer()
  server: Server;

  notifyAppointmentBooked(data: any) {
    this.server.emit('appointment-booked', data);
  }
}
