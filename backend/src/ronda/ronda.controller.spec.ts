import { Test, TestingModule } from '@nestjs/testing';
import { RondaController } from './ronda.controller';

describe('RondaController', () => {
  let controller: RondaController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RondaController],
    }).compile();

    controller = module.get<RondaController>(RondaController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
