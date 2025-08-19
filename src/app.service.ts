import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Payment service!';
  }

  createPayment(): string {
    return 'Payment created!';
  }
}
