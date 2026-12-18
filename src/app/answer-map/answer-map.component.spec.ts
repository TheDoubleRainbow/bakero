import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AppModule } from '../app.module';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AnswerMapComponent } from './answer-map.component';

describe('AnswerMapComponent', () => {
  let component: AnswerMapComponent;
  let fixture: ComponentFixture<AnswerMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [provideHttpClientTesting()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AnswerMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
