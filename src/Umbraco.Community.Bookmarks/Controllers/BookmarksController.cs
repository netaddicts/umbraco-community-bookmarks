using Asp.Versioning;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using Umbraco.Cms.Core.Models;
using Umbraco.Cms.Core.Models.Entities;
using Umbraco.Cms.Core.Services;
using Umbraco.Community.Bookmarks.Models;
using Umbraco.Community.Bookmarks.Services;

namespace Umbraco.Community.Bookmarks.Controllers;

[ApiVersion("1.0")]
[ApiExplorerSettings(GroupName = "Umbraco Community Bookmarks")]
public class BookmarksController(IBookmarkService bookmarkService, IEntityService entityService) : UmbracoCommunityBookmarksApiControllerBase
{
    [HttpGet("bookmarks")]
    [ProducesResponseType<IEnumerable<BookmarkResponseModel>>(StatusCodes.Status200OK)]
    public IActionResult GetAll()
    {
        var userKey = GetCurrentUserKey();
        
        if (userKey == Guid.Empty) return Unauthorized();

        var bookmarks = bookmarkService.GetAllForUser(userKey);
        
        return Ok(bookmarks.Select(b =>
        {
            var (name, path, icon) = GetItemDetails(b.ContentKey, b.EntityType);
        
            return new BookmarkResponseModel(b.Id, b.ContentKey, b.EntityType, b.CreatedAt, name, path, icon);
        }));
    }

    [HttpPost("bookmarks")]
    [ProducesResponseType<BookmarkResponseModel>(StatusCodes.Status201Created)]
    public IActionResult Add([FromBody] AddBookmarkRequestModel model)
    {
        var userKey = GetCurrentUserKey();
        
        if (userKey == Guid.Empty) return Unauthorized();

        var bookmark = bookmarkService.Add(userKey, model.ContentKey, model.EntityType);
        var (name, path, icon) = GetItemDetails(bookmark.ContentKey, bookmark.EntityType);
        
        return Created(string.Empty, new BookmarkResponseModel(bookmark.Id, bookmark.ContentKey, bookmark.EntityType, bookmark.CreatedAt, name, path, icon));
    }

    [HttpDelete("bookmarks/{id:guid}")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public IActionResult Delete(Guid id)
    {
        var userKey = GetCurrentUserKey();
        
        if (userKey == Guid.Empty) return Unauthorized();

        bookmarkService.Delete(userKey, id);
        
        return Ok();
    }

    [HttpPut("bookmarks/sort")]
    [ProducesResponseType(StatusCodes.Status200OK)]
    public IActionResult UpdateSortOrder([FromBody] UpdateSortOrderRequest request)
    {
        var userKey = GetCurrentUserKey();

        if (userKey == Guid.Empty) return Unauthorized();

        bookmarkService.UpdateSortOrder(userKey, request.OrderedIds);
        
        return Ok();
    }

    private (string name, string path, string icon) GetItemDetails(Guid contentKey, string entityType)
    {
        var objectType = entityType.Equals("media", StringComparison.OrdinalIgnoreCase)
            ? UmbracoObjectTypes.Media
            : UmbracoObjectTypes.Document;

        var entity = entityService.Get(contentKey, objectType);

        if (entity == null) return (string.Empty, string.Empty, string.Empty);

        var name = entity.Name ?? string.Empty;
        var defaultIcon = entityType.Equals("media", StringComparison.OrdinalIgnoreCase) ? "icon-picture" : "icon-document";
        var icon = (entity as IContentEntitySlim)?.ContentTypeIcon ?? defaultIcon;

        var ancestorIds = entity.Path
            .Split(',')
            .Select(s => int.TryParse(s, out var id) ? id : -1)
            .Where(id => id > 0 && id != entity.Id)
            .ToArray();

        if (ancestorIds.Length == 0)
            return (name, name, icon);

        var ancestors = entityService.GetAll(objectType, ancestorIds);

        var orderedNames = ancestorIds
            .Select(id => ancestors.FirstOrDefault(a => a.Id == id)?.Name)
            .Where(n => !string.IsNullOrEmpty(n))
            .Select(n => n!)
            .Append(name);

        return (name, string.Join(" / ", orderedNames), icon);
    }

    private Guid GetCurrentUserKey()
    {
        var subClaim = User.FindFirstValue("sub") ?? User.FindFirstValue(ClaimTypes.NameIdentifier);

        return Guid.TryParse(subClaim, out var key) ? key : Guid.Empty;
    }
}