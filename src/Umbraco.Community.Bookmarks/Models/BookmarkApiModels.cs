namespace Umbraco.Community.Bookmarks.Models;

public record BookmarkResponseModel(Guid Id, Guid ContentKey, string EntityType, DateTime CreatedAt, string ItemName, string ItemPath, string ItemIcon);

public record AddBookmarkRequestModel(Guid ContentKey, string EntityType);

public record UpdateSortOrderRequest(IEnumerable<Guid> OrderedIds);