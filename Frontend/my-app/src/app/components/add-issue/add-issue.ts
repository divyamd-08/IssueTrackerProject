import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // for ngModel
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../services/issue';

@Component({
  selector: 'app-add-issue',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [IssueService], // ✅ make sure IssueService is provided
  templateUrl: './add-issue.html',
  styleUrls: ['./add-issue.css']
})
export class AddIssueComponent {

  newIssue: Issue = {
    id: 0,
    title: '',
    description: '',
    assignedTo: '',
    priority: 'Low',
    status: 'Open'
  };

  constructor(private issueService: IssueService) { }

  addIssue(): void {
    console.log('Add Issue button clicked'); // ✅ test click
    this.issueService.createIssue(this.newIssue).subscribe(() => {
      alert('Issue added successfully!');
      // Reset form
      this.newIssue = {
        id: 0,
        title: '',
        description: '',
        assignedTo: '',
        priority: 'Low',
        status: 'Open'
      };
    });
  }
}