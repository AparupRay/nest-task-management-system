import { Logger, Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { JobsModule } from './jobs/jobs.module.js';
import { ConfigModule } from '@nestjs/config';
import { z } from 'zod';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

const APP_NAME = 'APP_NAME';
export const APP_LOGGER = 'APP_LOGGER';

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'nest-task-management-system',
    }),
    ConfigModule.forRoot({
      //Purpose of using ConfigModule is to manage the configuration of the application. It allows us to define environment variables and access them throughout the application. In this case, we are using ConfigModule to define the PORT environment variable and validate it using zod schema.
      validationSchema: z.object({
        //Purpose of using zod schema is to validate the environment variables. It allows us to define the shape of the environment variables and ensure that they meet the required criteria. In this case, we are using zod schema to validate the PORT environment variable and ensure that it is a positive integer between 1 and 5543222. If the PORT environment variable is not defined or does not meet the criteria, it will default to 3000.
        //Why we are not using PORT number directly instead of using zod schema? We are using zod schema to validate the PORT environment variable because it allows us to define the shape of the environment variables and ensure that they meet the required criteria. If we use the PORT number directly, we won't be able to validate it and ensure that it is a positive integer between 1 and 5543222. By using zod schema, we can ensure that the PORT environment variable is valid and meets the required criteria before starting the application.
        PORT: z.coerce.number().int().min(1).max(5543222).default(3000),
      }),
    }),
    JobsModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_NAME, //Purpose of using APP_NAME is to define a constant value that can be used throughout the application. It allows us to define a name for the application that can be used in logs, error messages, and other places where we need to identify the application. In this case, we are using APP_NAME to define the name of the application as 'Developer Job board API'.
      useValue: 'Developer Job board API', // Purpose of using useValue is to provide a constant value that can be injected into other classes. It allows us to define a value that can be used throughout the application without having to create a separate class or service. In this case, we are using useValue to provide the value of APP_NAME as 'Developer Job board API'.
    },
    {
      provide: APP_LOGGER, // Purpose of using APP_LOGGER is to define a constant value that can be used throughout the application. It allows us to define a logger instance that can be used in other classes to log messages, errors, and other information. In this case, we are using APP_LOGGER to define a logger instance that can be used throughout the application.
      inject: [APP_NAME], // Purpose of using inject is to specify the dependencies that are required by the provider. It allows us to define the dependencies that are needed to create the provider instance. In this case, we are using inject to specify that APP_LOGGER requires APP_NAME as a dependency.
      useFactory: (appName: string) => new Logger(appName), // Purpose of using useFactory is to provide a factory function that can be used to create the provider instance. It allows us to define a function that can create the provider instance based on the dependencies that are injected. In this case, we are using useFactory to create a new Logger instance with the appName that is injected as a dependency.
    },
  ],
})
export class AppModule {}
