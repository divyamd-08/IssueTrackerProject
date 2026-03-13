using Microsoft.EntityFrameworkCore;
using IssueTrackerAPI.Models;
using System;

namespace IssueTrackerAPI.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Issue> Issues { get; set; }

       protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    base.OnModelCreating(modelBuilder);
    // Force the Issues table to use the dbo schema
    modelBuilder.Entity<Issue>().ToTable("Issues", "dbo");

    // Seed data only — no column changes
    modelBuilder.Entity<Issue>().HasData(
        new Issue
        {
            Id = 1,
            Title = "Sample Issue 1",
            Description = "This is a test issue 1",
            Status = "Open",
            AssignedTo = "Divya",
            Priority = "High",
            DueDate = new DateTime(2026, 3, 16)  // constant date
        },
        new Issue
        {
            Id = 2,
            Title = "Sample Issue 2",
            Description = "This is a test issue 2",
            Status = "In Progress",
            AssignedTo = "Divya",
            Priority = "Medium",
            DueDate = new DateTime(2026, 3, 18)  // constant date
        }
    );
}
    }
}