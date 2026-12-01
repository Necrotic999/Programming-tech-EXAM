import { Module } from '@nestjs/common';
import { TaxController } from './tax/tax.controller';
import { TaxService } from './tax/tax.service';

@Module({
  controllers: [TaxController],
  providers: [TaxService],
})
export class AppModule {}
