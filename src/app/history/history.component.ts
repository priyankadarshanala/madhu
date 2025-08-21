import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-history',
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.scss']
})
export class HistoryComponent implements OnInit {

  quizHistory: any[] = [];

  ngOnInit(): void {
    const history = localStorage.getItem('quizHistory');
    this.quizHistory = history ? JSON.parse(history) : [];
  }

}
