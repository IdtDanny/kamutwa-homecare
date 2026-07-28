// backend/src/chat/chat.gateway.ts
import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  WsException,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Injectable, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
@WebSocketGateway({
  cors: {
    origin: '*', // In production, restrict this to your frontend domain
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private readonly logger = new Logger(ChatGateway.name);
  private connectedClients: Map<string, { userId: string; role: string }> = new Map();

  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  // --- Connection lifecycle ---
  async handleConnection(client: Socket) {
    try {
      // Extract token from handshake headers
      const token = client.handshake.headers.authorization?.split(' ')[1];
      if (!token) {
        throw new WsException('Unauthorized');
      }

      // Verify JWT
      const payload = this.jwtService.verify(token, {
        secret: this.configService.get('JWT_SECRET'),
      });

      // Store user info
      this.connectedClients.set(client.id, {
        userId: payload.sub,
        role: payload.role,
      });

      // Join a personal room for direct messages (e.g., user_123)
      client.join(`user_${payload.sub}`);
      this.logger.log(`Client connected: ${client.id} (User: ${payload.sub})`);
    } catch (error) {
      this.logger.warn(`Connection rejected: ${error.message}`);
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    const user = this.connectedClients.get(client.id);
    this.connectedClients.delete(client.id);
    this.logger.log(`Client disconnected: ${client.id}${user ? ` (User: ${user.userId})` : ''}`);
  }

  // --- Chat: Send a message ---
  @SubscribeMessage('send_message')
  async handleMessage(client: Socket, payload: { recipientId: string; message: string }) {
    const sender = this.connectedClients.get(client.id);
    if (!sender) {
      throw new WsException('Unauthorized');
    }

    // Emit to the recipient's private room
    this.server.to(`user_${payload.recipientId}`).emit('receive_message', {
      senderId: sender.userId,
      message: payload.message,
      timestamp: new Date().toISOString(),
    });

    // In a full implementation, you'd save this message to the database here.
    return { status: 'sent' };
  }

  // --- WebRTC Signaling: Offer ---
  @SubscribeMessage('webrtc_offer')
  async handleOffer(client: Socket, payload: { recipientId: string; sdp: string }) {
    const sender = this.connectedClients.get(client.id);
    if (!sender) {
      throw new WsException('Unauthorized');
    }

    // Forward the offer to the recipient
    this.server.to(`user_${payload.recipientId}`).emit('webrtc_offer', {
      senderId: sender.userId,
      sdp: payload.sdp,
    });
  }

  // --- WebRTC Signaling: Answer ---
  @SubscribeMessage('webrtc_answer')
  async handleAnswer(client: Socket, payload: { recipientId: string; sdp: string }) {
    const sender = this.connectedClients.get(client.id);
    if (!sender) {
      throw new WsException('Unauthorized');
    }

    this.server.to(`user_${payload.recipientId}`).emit('webrtc_answer', {
      senderId: sender.userId,
      sdp: payload.sdp,
    });
  }

  // --- WebRTC Signaling: ICE Candidate ---
  @SubscribeMessage('webrtc_ice')
  async handleIce(client: Socket, payload: { recipientId: string; candidate: string }) {
    const sender = this.connectedClients.get(client.id);
    if (!sender) {
      throw new WsException('Unauthorized');
    }

    this.server.to(`user_${payload.recipientId}`).emit('webrtc_ice', {
      senderId: sender.userId,
      candidate: payload.candidate,
    });
  }
}