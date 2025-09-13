import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('users')
export class User {

    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ unique: true })
    username: string;

    @Column()
    password: string;

    @Column({ default: 'user' })
    role: string;

    @Column({ default: true })
    isActive: boolean;

    @Column({ type: 'timestamp', nullable: true })
    lastLogin: Date | null;

    @Column()
    phone: string;

    @Column()
    timezone: string;

    @Column()
    windowHours: number;

    @Column()
    maxAttempts: number;

    @Column("text", { array: true, default: [] })
    channels: string[];

    @CreateDateColumn()
    createdAt: Date;

}
