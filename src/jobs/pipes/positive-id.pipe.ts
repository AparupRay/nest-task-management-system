import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable() // Purpose of using @Injectable decorator is to mark the class as a provider that can be injected into other classes. In NestJS, providers are classes that can be injected as dependencies into other classes, such as controllers or services. By using the @Injectable decorator, we are telling NestJS that this class can be used as a provider and can be injected into other classes that require it.
export class PositiveIdPipe implements PipeTransform<number, number> {
  //Purpose of implementing PipeTransform interface is to define a custom pipe that can be used to transform and validate incoming data in NestJS. The PipeTransform interface defines a single method called transform, which takes an input value and returns a transformed value. By implementing this interface, we can create our own custom pipe that can be used to validate and transform incoming data in our application.
  transform(value: number): number {
    if (!Number.isSafeInteger(value) || value < 1) {
      throw new BadRequestException(
        'Validation failed (positive integer is expected)',
      );
    }
    return value;
  }
}
