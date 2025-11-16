import { Test, TestingModule } from '@nestjs/testing';
import { RendicionResolver } from './rendicion.resolver';

describe('RendicionResolver', () => {
  let resolver: RendicionResolver;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RendicionResolver],
    }).compile();

    resolver = module.get<RendicionResolver>(RendicionResolver);
  });

  it('should be defined', () => {
    expect(resolver).toBeDefined();
  });
});
