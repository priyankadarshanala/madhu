import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-result',
  templateUrl: './result.component.html',
  styleUrls: ['./result.component.scss']
})
export class ResultComponent implements OnInit {
  name: string = '';
  score: number = 0;
  correct: number = 0;
  wrong: number = 0;
  history: any[] = [];

  ngOnInit(): void {
    this.name = localStorage.getItem("name") || '';
    this.score = Number(localStorage.getItem("quizScore"));
    this.correct = Number(localStorage.getItem("correctAnswers"));
    this.wrong = Number(localStorage.getItem("wrongAnswers"));
    this.history = JSON.parse(localStorage.getItem("quizHistory") || '[]');
  }
}
