import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../services/issue';

@Component({
  selector: 'app-create-issue',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './create-issue.html',
  styleUrls: ['./create-issue.css']
})
export class CreateIssue {

  issue: Issue = {
    id: 0,
    title: '',
    description: '',
    assignedTo: '',
    priority: 'Medium',
    status: 'Open'
  };
  developers: string[] = [
  'Divya',
  'Rahul',
  'Arun',
  'Priya',
  'john',
  'Alex'
];

  constructor(
    private issueService: IssueService,
    private router: Router
  ) {}

  createIssue() {
    this.issueService.createIssue(this.issue).subscribe(() => {
      alert('Issue Created Successfully');
      this.router.navigate(['/']);
    });
  }

}