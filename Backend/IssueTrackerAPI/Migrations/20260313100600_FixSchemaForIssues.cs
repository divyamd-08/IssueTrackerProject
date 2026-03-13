using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace IssueTrackerAPI.Migrations
{
    /// <inheritdoc />
    public partial class FixSchemaForIssues : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "dbo");

            migrationBuilder.RenameTable(
                name: "Issues",
                newName: "Issues",
                newSchema: "dbo");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameTable(
                name: "Issues",
                schema: "dbo",
                newName: "Issues");
        }
    }
}
