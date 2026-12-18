import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AppModule } from './app.module';
import { TestBed } from '@angular/core/testing';

import { OpenWeatherService } from './open-weather.service';

describe('OpenWeatherService', () => {
  beforeEach(() => TestBed.configureTestingModule({ imports: [AppModule], providers: [provideHttpClientTesting()] }));

  it('should be created', () => {
    const service: OpenWeatherService = TestBed.inject(OpenWeatherService);
    expect(service).toBeTruthy();
  });
});
