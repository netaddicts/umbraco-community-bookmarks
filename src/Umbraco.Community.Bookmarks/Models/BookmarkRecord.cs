using NPoco;

namespace Umbraco.Community.Bookmarks.Models;

[TableName(TableName)]
[PrimaryKey(nameof(Id), AutoIncrement = false)]
[ExplicitColumns]
public class BookmarkRecord
{
    public const string TableName = "Bookmarks";

    [Column(nameof(Id))]
    public Guid Id { get; set; }

    [Column(nameof(UserKey))]
    public Guid UserKey { get; set; }

    [Column(nameof(ContentKey))]
    public Guid ContentKey { get; set; }

    [Column(nameof(EntityType))]
    public string EntityType { get; set; } = string.Empty;

    [Column(nameof(CreatedAt))]
    public DateTime CreatedAt { get; set; }

    [Column(nameof(SortOrder))]
    public int SortOrder { get; set; }
}