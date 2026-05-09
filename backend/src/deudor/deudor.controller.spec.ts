import { Test, TestingModule } from '@nestjs/testing';
import { DeudorController } from './deudor.controller';

describe('DeudorController', () => {
  let controller: DeudorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DeudorController],
    }).compile();

    controller = module.get<DeudorController>(DeudorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
