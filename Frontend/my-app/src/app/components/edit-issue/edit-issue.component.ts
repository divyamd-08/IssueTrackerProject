import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../services/issue';

@Component({
  selector: 'app-edit-issue',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-issue.component.html',
  styleUrls: ['./edit-issue.component.css']
})
export class EditIssueComponent implements OnInit {

  issue: Issue = {
    id: 0,
    title: '',
    description: '',
    status: '',
    assignedTo: '',
    priority: ''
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
    private route: ActivatedRoute,
    private router: Router,
    private issueService: IssueService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.issueService.getIssueById(id).subscribe((data: Issue) => {
      this.issue = data;
    });

  }

  updateIssue() {

    this.issueService.updateIssue(this.issue).subscribe(() => {

      alert('Issue updated successfully');

      this.router.navigate(['/']);

    });

  }

}