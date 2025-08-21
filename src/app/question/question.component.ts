
// import { Component, OnInit } from '@angular/core';
// import { interval } from 'rxjs';
// import { QuestionService } from '../service/question.service';

// @Component({
//   selector: 'app-question',
//   templateUrl: './question.component.html',
//   styleUrls: ['./question.component.scss']
// })
// export class QuestionComponent implements OnInit {

//   public name: string = "";
//   public questionList: any = [];
//   public currentQuestion: number = 0;
//   public points: number = 0;
//   counter = 60;
//   correctAnswer: number = 0;
//   inCorrectAnswer: number = 0;
//   interval$: any;
//   progress: string = "0";
//   isQuizCompleted: boolean = false;

//   constructor(private questionService: QuestionService) {}

//   ngOnInit(): void {
//     this.name = localStorage.getItem("name") || "Anonymous";
//     this.getAllQuestions();
//     this.startCounter();
//   }

//   getAllQuestions() {
//     this.questionService.getQuestionJson()
//       .subscribe(res => {
//         this.questionList = res.questions;
//       });
//   }

//   nextQuestion() {
//     this.currentQuestion++;
//   }

//   previousQuestion() {
//     this.currentQuestion--;
//   }

//   answer(currentQno: number, option: any) {
//     if (option.correct) {
//       this.points += 10;
//       this.correctAnswer++;
//     } else {
//       this.points -= 10;
//       this.inCorrectAnswer++;
//     }

//     setTimeout(() => {
//       this.currentQuestion++;
//       this.resetCounter();
//       this.getProgressPercent();

//       if (this.currentQuestion === this.questionList.length) {
//         this.completeQuiz();
//       }
//     }, 1000);
//   }

//   startCounter() {
//     this.interval$ = interval(1000).subscribe(() => {
//       this.counter--;
//       if (this.counter === 0) {
//         this.currentQuestion++;
//         this.counter = 60;
//         this.points -= 10;

//         if (this.currentQuestion === this.questionList.length) {
//           this.completeQuiz();
//         }
//       }
//     });

//     // Stop timer after 10 minutes
//     setTimeout(() => {
//       this.interval$.unsubscribe();
//     }, 600000);
//   }

//   stopCounter() {
//     if (this.interval$) {
//       this.interval$.unsubscribe();
//     }
//     this.counter = 0;
//   }

//   resetCounter() {
//     this.stopCounter();
//     this.counter = 60;
//     this.startCounter();
//   }

//   resetQuiz() {
//     this.resetCounter();
//     this.getAllQuestions();
//     this.points = 0;
//     this.counter = 60;
//     this.currentQuestion = 0;
//     this.progress = "0";
//     this.correctAnswer = 0;
//     this.inCorrectAnswer = 0;
//     this.isQuizCompleted = false;
//   }

//   getProgressPercent() {
//     this.progress = ((this.currentQuestion / this.questionList.length) * 100).toString();
//     return this.progress;
//   }

//   completeQuiz() {
//     this.isQuizCompleted = true;
//     this.stopCounter();

//     // ✅ Save quiz history
//     const history = JSON.parse(localStorage.getItem('quizHistory') || '[]');
//     history.push({
//       name: this.name,
//       score: this.points,
//       date: new Date().toLocaleString()
//     });
//     localStorage.setItem('quizHistory', JSON.stringify(history));
//   }
// }
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { interval } from 'rxjs';
import { QuestionService } from '../service/question.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-question',
  templateUrl: './question.component.html',
  styleUrls: ['./question.component.scss']
})
export class QuestionComponent implements OnInit {

  public name: string = '';
  public questionList: any[] = [];
  public currentQuestion: number = 0;
  public points: number = 0;
  counter = 60;
  correctAnswer: number = 0;
  inCorrectAnswer: number = 0;
  interval$: any;
  progress: string = '0';
  isQuizCompleted: boolean = false;
  userAnswers: any[] = [];

  constructor(
    private questionService: QuestionService,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser || currentUser.role !== 'applicant') {
      this.router.navigate(['/login']);
      return;
    }
    
    this.name = currentUser.name || 'Anonymous';
    this.getAllQuestions();
    this.startCounter();
  }

  getAllQuestions() {
    this.questionService.getQuestionJson().subscribe(res => {
      this.questionList = res.questions;
      // Initialize user answers array
      this.userAnswers = new Array(this.questionList.length).fill(null);
    });
  }

  nextQuestion() {
    if (this.currentQuestion < this.questionList.length - 1) {
      this.currentQuestion++;
      this.resetCounter();
      this.getProgressPercent();
    }
  }

  previousQuestion() {
    if (this.currentQuestion > 0) {
      this.currentQuestion--;
      this.resetCounter();
      this.getProgressPercent();
    }
  }

  answer(currentQno: number, option: any) {
    if (this.isQuizCompleted) return;

    // Store user's answer
    this.userAnswers[currentQno] = option;

    // Calculate score silently (no visual feedback)
    if (option.correct) {
      this.points += 10;
      this.correctAnswer++;
    } else {
      this.points -= 10;
      this.inCorrectAnswer++;
    }

    // Move to next question immediately without delay or visual feedback
    if (this.currentQuestion < this.questionList.length - 1) {
      this.currentQuestion++;
      this.resetCounter();
      this.getProgressPercent();
    } else {
      this.completeQuiz();
    }
  }

  startCounter() {
    this.interval$ = interval(1000).subscribe(() => {
      this.counter--;
      if (this.counter === 0) {
        if (this.currentQuestion < this.questionList.length - 1) {
          this.currentQuestion++;
          this.points -= 10;
          this.resetCounter();
          this.getProgressPercent();
        } else {
          this.completeQuiz();
        }
      }
    });

    setTimeout(() => {
      this.interval$.unsubscribe();
    }, 600000); // 10 minutes
  }

  stopCounter() {
    if (this.interval$) {
      this.interval$.unsubscribe();
    }
    this.counter = 0;
  }

  resetCounter() {
    this.stopCounter();
    this.counter = 60;
    this.startCounter();
  }

  resetQuiz() {
    this.resetCounter();
    this.getAllQuestions();
    this.points = 0;
    this.counter = 60;
    this.currentQuestion = 0;
    this.progress = '0';
    this.correctAnswer = 0;
    this.inCorrectAnswer = 0;
    this.isQuizCompleted = false;
    this.userAnswers = [];
  }

  getProgressPercent() {
    const percent = ((this.currentQuestion + 1) / this.questionList.length) * 100;
    this.progress = percent.toFixed(0);
    return this.progress;
  }

  completeQuiz() {
    this.isQuizCompleted = true;
    this.stopCounter();

    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      // Save submission to localStorage
      const submission = {
        email: currentUser.email,
        name: currentUser.name || 'Anonymous',
        answers: this.userAnswers,
        score: this.points,
        date: new Date().toLocaleString(),
        status: 'Pending'
      };

      const submissions = JSON.parse(localStorage.getItem('submissions') || '[]');
      submissions.push(submission);
      localStorage.setItem('submissions', JSON.stringify(submissions));
    }

    // Redirect back to applicant dashboard after a short delay
    setTimeout(() => {
      this.router.navigate(['/applicant-dashboard']);
    }, 2000);
  }
}
