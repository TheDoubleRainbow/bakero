import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AppModule } from './app.module';
import { TestBed } from '@angular/core/testing';

import { GameService } from './game.service';

describe('GameService', () => {
  beforeEach(() => TestBed.configureTestingModule({ imports: [AppModule], providers: [provideHttpClientTesting()] }));

  it('should be created', () => {
    const service: GameService = TestBed.inject(GameService);
    expect(service).toBeTruthy();
  });
});
