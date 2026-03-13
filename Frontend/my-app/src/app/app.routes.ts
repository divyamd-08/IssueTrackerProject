import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { CreateIssue } from './pages/create-issue/create-issue';
import { IssueListComponent } from './components/issue-list/issue-list';
import { EditIssueComponent } from './components/edit-issue/edit-issue.component';


export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'issues', component: IssueListComponent },
  { path: 'create', component: CreateIssue },
  { path: 'edit/:id', component: EditIssueComponent }
];