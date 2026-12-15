import { ChangeDetectionStrategy, Component, OnInit, Input } from '@angular/core';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
  selector: 'app-question-stats',
  templateUrl: './question-stats.component.html',
  styleUrls: ['./question-stats.component.scss']
})
export class QuestionStatsComponent implements OnInit {

  constructor() { }

  @Input()
  stats

  ngOnInit() {
  }

}
