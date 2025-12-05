import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from 'src/users/users.entity';

@Entity('messages')
export class Message {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    content: string;

    @ManyToOne(() => User, user => user.sentMessages)
    @JoinColumn({ name: 'sender_id' })  
    sender: User;

    @ManyToOne(() => User, user => user.receivedMessages)
    @JoinColumn({ name: 'receiver_id' })
    receiver: User;

    @CreateDateColumn({ type: 'timestamp' })
    created_at: Date;
}
