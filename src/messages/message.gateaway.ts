import {
  SubscribeMessage,
  WebSocketGateway,
  OnGatewayConnection,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UserService } from 'src/users/users.service';
import { MessagesService } from './message.service';

@WebSocketGateway({ cors: true })
export class MessagesGateway implements OnGatewayConnection {
  @WebSocketServer()
  server: Server;

  constructor(
    private messagesService: MessagesService,
    private usersService: UserService,
  ) {}

  async handleConnection(client: Socket) {
  }

  @SubscribeMessage('private_message')
  async handleMessage(
    @MessageBody() data: { senderId: number; receiverId: number; content: string },
    @ConnectedSocket() client: Socket,
  ) {
    const sender = await this.usersService.findById(data.senderId);
    const receiver = await this.usersService.findById(data.receiverId);

    if (!sender || !receiver) return;

    // Mesaj DB-ə save olunur
    const message = await this.messagesService.createMessage(sender, receiver, data.content);

    // Receiver-ə göndər
    this.server.to(`user_${receiver.id}`).emit('private_message', message);

    // Sender-ə təsdiq göndər
    client.emit('private_message', message);
  }

  @SubscribeMessage('join')
  handleJoin(@MessageBody() userId: number, @ConnectedSocket() client: Socket) {
    client.join(`user_${userId}`);
  }
}
