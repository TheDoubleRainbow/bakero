import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AppModule } from '../app.module';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnswerMarkerStatsComponent } from './answer-marker-stats.component';

describe('AnswerMarkerStatsComponent', () => {
  let component: AnswerMarkerStatsComponent;
  let fixture: ComponentFixture<AnswerMarkerStatsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AnswerMarkerStatsComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('stats', { display: true, temp: 293, pressure: 1000, humidity: 50, elevation: 70 });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
