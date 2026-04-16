using Umbraco.Cms.Infrastructure.Migrations;
using Umbraco.Community.Bookmarks.Models;

namespace Umbraco.Community.Bookmarks.Migrations;

public class CreateBookmarksTable(IMigrationContext context) : AsyncMigrationBase(context)
{
    protected override Task MigrateAsync()
    {
        if (!TableExists(BookmarkRecord.TableName))
        {
            Create.Table<BookmarkRecord>().Do();
        }

        return Task.CompletedTask;
    }
}