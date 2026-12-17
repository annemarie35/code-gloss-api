import { Injectable } from '@nestjs/common';
import packageJSON from '../package.json' with {type: 'json'}

@Injectable()
export class AppService {
  getHello() {
    return {
      name: packageJSON.name,
      version: packageJSON.version,
    };
  }
}