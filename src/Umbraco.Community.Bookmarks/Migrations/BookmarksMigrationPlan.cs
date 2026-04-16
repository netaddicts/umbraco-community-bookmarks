using Umbraco.Cms.Infrastructure.Migrations;

namespace Umbraco.Community.Bookmarks.Migrations;

public class BookmarksMigrationPlan : MigrationPlan
{
    public BookmarksMigrationPlan() : base("UmbracoCommunityBookmarks")
    {
        From(string.Empty)
            .To<CreateBookmarksTable>("1.0.0-bookmarks-table");
    }
}