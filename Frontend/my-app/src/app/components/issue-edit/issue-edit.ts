import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IssueService } from '../../services/issue.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-issue-edit',
  templateUrl: './issue-edit.html',
  standalone: true,
  imports: [FormsModule]
})
export class IssueEdit implements OnInit {

  issue: any = {};
  issueId: any;

  constructor(
    private route: ActivatedRoute,
    private issueService: IssueService,
    private router: Router
  ) {}

  ngOnInit() {

    this.issueId = this.route.snapshot.paramMap.get('id');

    this.issueService.getIssues().subscribe(data => {
      this.issue = data.find((i: any) => i.id == this.issueId);
    });

  }

  updateIssue() {

    this.issueService.updateIssue(this.issue).subscribe(() => {
      alert("Issue Updated Successfully");
      this.router.navigate(['/issues']);
    });

  }

}