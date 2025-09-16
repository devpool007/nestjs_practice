import { Module } from '@nestjs/common';
import { ConfigModule } from 'src/config/config.module';
//decorator
@Module({
  imports: [ConfigModule],
})
export class TopicsModule {}
