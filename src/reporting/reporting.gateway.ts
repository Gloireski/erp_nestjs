import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

// Usability requirement: "Dashboards: real-time data visualization tools".
// Any module can call reportingGateway.pushDashboardUpdate(...) after a
// write (new invoice, low-stock event, closed deal) to push a live refresh
// instead of making the frontend poll.
@WebSocketGateway({ cors: true, namespace: 'dashboard' })
export class ReportingGateway {
  @WebSocketServer()
  server: Server;

  pushDashboardUpdate(event: string, payload: unknown) {
    this.server?.emit(event, payload);
  }
}
