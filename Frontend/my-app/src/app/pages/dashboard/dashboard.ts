import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../services/issue';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit {

  issues: Issue[] = [];

  totalIssues: number = 0;
  openIssues: number = 0;
  inProgressIssues: number = 0;
  completedIssues: number = 0;

  constructor(private issueService: IssueService) {}

  ngOnInit(): void {
    this.loadIssues();
  }

  loadIssues(): void {

    this.issueService.getIssues().subscribe((data: Issue[]) => {

      // Dashboard statistics (use full data)
      this.totalIssues = data.length;

      this.openIssues = data.filter(
        issue => issue.status === 'Open'
      ).length;

      this.inProgressIssues = data.filter(
        issue => issue.status === 'In Progress'
      ).length;

      this.completedIssues = data.filter(
        issue => issue.status === 'Completed'
      ).length;

      // Show only latest 10 issues in table
      this.issues = data
        .sort((a,b) => b.id - a.id)   // newest first
        .slice(0,5);                 // only 10 issues

    });

  }

}