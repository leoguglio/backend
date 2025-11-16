import { Test, TestingModule } from '@nestjs/testing';
import { RendicionService } from './rendicion.service';

describe('RendicionService', () => {
  let service: RendicionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RendicionService],
    }).compile();

    service = module.get<RendicionService>(RendicionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
