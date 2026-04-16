using Umbraco.Community.Bookmarks.Models;

namespace Umbraco.Community.Bookmarks.Services;

public interface IBookmarkService
{
    IEnumerable<BookmarkRecord> GetAllForUser(Guid userKey);
    BookmarkRecord Add(Guid userKey, Guid contentKey, string entityType);
    void Delete(Guid userKey, Guid id);
    void UpdateSortOrder(Guid userKey, IEnumerable<Guid> orderedIds);
}