import { NestFactory } from '@nestjs/core';
import { APP_LOGGER, AppModule, ObserveInstrument } from './app.module.js';
import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.setGlobalPrefix('api'); //Purpose of using setGlobalPrefix is to set a global prefix for all the routes in the application. In this case, we are setting the prefix to 'api', which means that all the routes will be prefixed with '/api'. For example, if we have a route '/jobs', it will become '/api/jobs'. This helps to organize the routes and avoid conflicts with other routes in the application.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true })); //Purpose of using whitelist is to strip any properties that are not defined in the DTO (Data Transfer Object) from the incoming request body. This helps to prevent any unexpected or malicious data from being processed by the application. By enabling whitelist, we ensure that only the properties defined in the DTO are allowed and any additional properties will be ignored.
  //The ValidationPipe is a built-in pipe in NestJS that provides validation and transformation capabilities for incoming requests. It can be used to validate the request body, query parameters, and route parameters based on the defined DTOs (Data Transfer Objects). The ValidationPipe automatically checks the incoming data against the defined validation rules and throws an error if any validation fails. It also transforms the incoming data into the desired format based on the DTOs.
  //If its already tranforms the nwhat is the purpose error thrown? The purpose of throwing an error is to provide feedback to the client that the incoming request data does not meet the expected validation criteria. This helps to ensure that the application only processes valid and expected data, which can prevent potential issues or vulnerabilities. By throwing an error, the client can be informed about what went wrong and can take appropriate action to correct the request before resending it. But it will not break the application, it will just return a response with the error message and status code indicating the validation failure. The application will continue to run and handle other requests as normal.
  //The ValidationPipe can be configured with various options, such as enabling or disabling validation, enabling or disabling transformation, and customizing error messages. It can be applied globally to all routes or selectively to specific routes or controllers.

  app.enableVersioning({ type: VersioningType.URI, defaultVersion: '1' }); //Purpose of using enableVersioning is to enable API versioning in the application. It allows us to define different versions of the API and handle requests based on the specified version. In this case, we are using URI versioning, which means that the version will be specified in the URL path. For example, if we have a route '/jobs' and we want to create a version 1 of the API, we can define the route as '/v1/jobs'. This helps to manage changes and updates to the API without breaking existing clients that rely on older versions.

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Developer Job board API')
    .setDescription('The Developer Job board API description')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document); //Purpose of using SwaggerModule is to generate API documentation for the application. It provides a user-friendly interface to explore and test the API endpoints. In this case, we are setting up the Swagger documentation at the route '/api/docs'. This allows developers and users to easily access the API documentation and understand how to interact with the API endpoints.

  const configService = app.get(ConfigService); // Retrieve the ConfigService instance. Purpose of using ConfigService is to access the configuration values defined in the application. It allows us to retrieve environment variables and other configuration settings that are needed for the application to run properly. In this case, we are using ConfigService to retrieve the PORT value from the environment variables.
  const PORT = configService.getOrThrow<number>('PORT'); // Purpose of using getOrThrow method is to retrieve the value of the PORT environment variable from the configuration. If the PORT variable is not defined, it will throw an error and prevent the application from starting. This ensures that the application has a valid PORT value to listen on and avoids potential issues with undefined or invalid values.
  await app.listen(PORT);

  const logger = app.get<Logger>(APP_LOGGER); // Purpose of using app.get<Logger>(APP_LOGGER) is to retrieve the logger instance that was defined in the AppModule. It allows us to log messages, errors, and other information throughout the application. In this case, we are using the logger to log a message indicating that the server is listening on the specified PORT.
  logger.log(`Server is listening at ${await app.getUrl()}`); // Purpose of using await app.getUrl() is to retrieve the URL at which the application is running. It allows us to log the complete URL, including the protocol (http or https), hostname, and port number. This provides useful information for developers and users to access the application and verify that it is running correctly.
}
await bootstrap();

//nest g module jobs
//nest g controller jobs
//nest g service jobs
//npm install class-validator class-transformer
//npm i --save @nestjs/config
//npm install zod
//npm install --save @nestjs/swagger
//Swagger Link
//http://localhost:3000/api/docs.
//TypeORM part we have skipped here - with PostGreSQL database. We can add it later if needed.
//Check the video link for that. https://www.youtube.com/watch?v=NcTp5FH8ZYM - 5:20:35
