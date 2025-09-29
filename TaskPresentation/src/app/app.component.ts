import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>{{title}}</h1>
        <p>Task Management System</p>
      </header>
      
      <main class="app-main">
        <app-task-list></app-task-list>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }
    
    .app-header {
      text-align: center;
      color: white;
      margin-bottom: 30px;
    }
    
    .app-header h1 {
      font-size: 2.5rem;
      margin: 0;
      font-weight: 300;
    }
    
    .app-header p {
      font-size: 1.1rem;
      margin: 10px 0 0 0;
      opacity: 0.8;
    }
    
    .app-main {
      max-width: 1200px;
      margin: 0 auto;
    }
  `]
})
export class AppComponent {
  title = 'Task Manager';
}