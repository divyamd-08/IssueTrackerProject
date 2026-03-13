import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IssueService } from '../../services/issue.service';
import { Issue } from '../../services/issue';
import { Router, RouterModule } from '@angular/router';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-issue-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './issue-list.component.html',
  styleUrls: ['./issue-list.component.css']
})
export class IssueListComponent implements OnInit {

  issues: Issue[] = [];
  searchText: string = '';
  currentPage = 1;
  itemsPerPage = 5;

  filterColumn: 'status' | 'priority' | '' = '';
  filterValue: string = '';

  constructor(private issueService: IssueService, private router: Router) {}

  ngOnInit(): void {
    this.loadIssues();
  }

  // Search & Filter
  get filteredIssues(): Issue[] {
    return this.issues.filter(issue => this.matchesSearch(issue));
  }

  get paginatedIssues(): Issue[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = this.currentPage * this.itemsPerPage;
    return this.filteredIssues.slice(start, end);
  }

  loadIssues() {
    this.issueService.getIssues().subscribe(data => {
      this.issues = data.sort((a, b) => a.id - b.id);
    });
  }

  onSearch(value: string) { this.searchText = value.toLowerCase(); }

  matchesSearch(issue: Issue): boolean {
    const search = this.searchText;
    const matchesSearch =
      (issue.title || '').toLowerCase().includes(search) ||
      (issue.status || '').toLowerCase().includes(search) ||
      (issue.assignedTo || '').toLowerCase().includes(search) ||
      (issue.priority || '').toLowerCase().includes(search);

    const matchesFilter = !this.filterColumn || issue[this.filterColumn as 'status' | 'priority'] === this.filterValue;
    return matchesSearch && matchesFilter;
  }

  highlight(text: string): string {
    if (!this.searchText) return text || '';
    const regex = new RegExp(`(${this.searchText})`, 'gi');
    return (text || '').replace(regex, `<span class="highlight">$1</span>`);
  }

  // Filters
  setFilter(column: 'status' | 'priority', value: string) {
    if (this.filterColumn === column && this.filterValue === value) {
      this.filterColumn = '';
      this.filterValue = '';
    } else {
      this.filterColumn = column;
      this.filterValue = value;
    }
  }

  clearFilter(column: 'status' | 'priority') {
    if (this.filterColumn === column) {
      this.filterColumn = '';
      this.filterValue = '';
    }
  }

  // Delete
  deleteIssue(id: number) {
    if (confirm("Are you sure you want to delete this issue?")) {
      this.issueService.deleteIssue(id).subscribe(() => {
        alert("Issue deleted successfully");
        this.loadIssues();
      });
    }
  }

  // Excel Export
  exportToExcel() {
    const worksheet = XLSX.utils.json_to_sheet(this.issues);
    const workbook = { Sheets: { 'Issues': worksheet }, SheetNames: ['Issues'] };
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const blob = new Blob([excelBuffer], { type: 'application/octet-stream' });
    FileSaver.saveAs(blob, 'issues.xlsx');
  }

  // Styling helpers
  statusClass(value: string): string {
    const map: { [key:string]:string } = {
      'High': 'high',
      'Medium': 'medium',
      'Low': 'low'
    };
    return map[value] || '';
  }

  getStatusClass(status: string) {
    if (status === 'Open') return 'status-open';
    if (status === 'In Progress') return 'status-progress';
    if (status === 'Completed') return 'status-completed';
    return '';
  }

  isOverdue(date?: string): boolean {
    if (!date) return false;
    return new Date(date) < new Date();
  }
}