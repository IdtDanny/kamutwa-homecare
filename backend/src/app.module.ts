// // backend/src/app.module.ts (add AuthModule, UsersModule, OtpModule to imports)
// import { Module } from '@nestjs/common';
// import { ConfigModule } from '@nestjs/config';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
// import { UsersModule } from './users/users.module';
// import { OtpModule } from './otp/otp.module';
// import { AuthModule } from './auth/auth.module';
// import { ConfigService } from '@nestjs/config';

// @Module({
//   imports: [
//     ConfigModule.forRoot({
//       isGlobal: true,
//     }),
//     TypeOrmModule.forRootAsync({
//       imports: [ConfigModule],
//       inject: [ConfigService],
//       useFactory: (configService: ConfigService) => ({
//         type: 'postgres',
//         host: configService.get('POSTGRES_HOST', 'localhost'),
//         port: configService.get<number>('POSTGRES_PORT', 5432),
//         username: configService.get('POSTGRES_USER', 'homecare_user'),
//         password: configService.get('POSTGRES_PASSWORD', 'secure_password_123'),
//         database: configService.get('POSTGRES_DB', 'homecare_db'),
//         entities: [__dirname + '/**/*.entity{.ts,.js}'],
//         synchronize: true,
//         autoLoadEntities: true,
//       }),
//     }),
//     UsersModule,
//     OtpModule,
//     AuthModule,
//   ],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}

// backend/src/app.module.ts (update imports)
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { OtpModule } from './otp/otp.module';
import { AuthModule } from './auth/auth.module';
import { AppointmentsModule } from './appointments/appointments.module'; // NEW

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('POSTGRES_HOST', 'localhost'),
        port: configService.get<number>('POSTGRES_PORT', 5432),
        username: configService.get('POSTGRES_USER', 'homecare_user'),
        password: configService.get('POSTGRES_PASSWORD', 'secure_password_123'),
        database: configService.get('POSTGRES_DB', 'homecare_db'),
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: true,
        autoLoadEntities: true,
      }),
    }),
    UsersModule,
    OtpModule,
    AuthModule,
    AppointmentsModule, // NEW
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}