using Umbraco.Cms.Infrastructure.Scoping;
using Umbraco.Community.Bookmarks.Models;

namespace Umbraco.Community.Bookmarks.Services;

public class BookmarkService(IScopeProvider scopeProvider) : IBookmarkService
{
    public IEnumerable<BookmarkRecord> GetAllForUser(Guid userKey)
    {
        using var scope = scopeProvider.CreateScope();
        var results = scope.Database.Fetch<BookmarkRecord>(
            $"WHERE {nameof(BookmarkRecord.UserKey)} = @0 ORDER BY {nameof(BookmarkRecord.SortOrder)}, {nameof(BookmarkRecord.CreatedAt)}", userKey);
    
        scope.Complete();
    
        return results;
    }

    public BookmarkRecord Add(Guid userKey, Guid contentKey, string entityType)
    {
        using var scope = scopeProvider.CreateScope();

        var nextSortOrder = scope.Database.ExecuteScalar<int>(
            $"SELECT COALESCE(MAX({nameof(BookmarkRecord.SortOrder)}), -1) + 1 FROM {BookmarkRecord.TableName} WHERE {nameof(BookmarkRecord.UserKey)} = @0 AND {nameof(BookmarkRecord.EntityType)} = @1",
            userKey, entityType);

        var record = new BookmarkRecord
        {
            Id = Guid.NewGuid(),
            UserKey = userKey,
            ContentKey = contentKey,
            EntityType = entityType,
            CreatedAt = DateTime.UtcNow,
            SortOrder = nextSortOrder,
        };

        scope.Database.Insert(record);

        scope.Complete();
    
        return record;
    }

    public void Delete(Guid userKey, Guid id)
    {
        using var scope = scopeProvider.CreateScope();
    
        scope.Database.Delete<BookmarkRecord>($"WHERE {nameof(BookmarkRecord.Id)} = @0 AND {nameof(BookmarkRecord.UserKey)} = @1", id, userKey);
    
        scope.Complete();
    }

    public void UpdateSortOrder(Guid userKey, IEnumerable<Guid> orderedIds)
    {
        using var scope = scopeProvider.CreateScope();
    
        var index = 0;
    
        foreach (var id in orderedIds)
        {
            scope.Database.Execute(
                $"UPDATE {BookmarkRecord.TableName} SET {nameof(BookmarkRecord.SortOrder)} = @0 WHERE {nameof(BookmarkRecord.Id)} = @1 AND {nameof(BookmarkRecord.UserKey)} = @2",
                index++, id, userKey);
        }
    
        scope.Complete();
    }
}