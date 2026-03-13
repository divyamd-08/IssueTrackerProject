import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Issue } from './issue';
import { environment } from '../../environments/environment'; // Import environment to get API URL

@Injectable({
  providedIn: 'root'
})
export class IssueService {

  private apiUrl ='http://localhost:5300/api/Issue';  // HTTP port

  constructor(private http: HttpClient) { }

  // Get all issues
  getIssues(): Observable<Issue[]> {
    return this.http.get<Issue[]>(this.apiUrl);
  }

  // Create new issue
  createIssue(issue: Issue): Observable<Issue> {
    return this.http.post<Issue>(this.apiUrl, issue);
  }

  // Update issue
  updateIssue(issue: Issue): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${issue.id}`, issue);
  }

  // Delete issue
  deleteIssue(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
   
  getIssueById(id: number) {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }
}
