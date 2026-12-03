using LibraryApi.Dtos;
using LibraryApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace LibraryApi.Controllers;

[Route("api/[controller]")]
[ApiController]
public class AuthorsController : ControllerBase
{
    private readonly LibraryDbContext _context;

    public AuthorsController(
        LibraryDbContext context)
    {
        _context = context;
    }


    [HttpGet]
    public async Task<ActionResult<List<AuthorDto>>>
        GetAuthors()
    {
        return await _context.Authors
            .AsNoTracking()
            .OrderBy(a => a.LastName)
            .Select(a => new AuthorDto
            {
                Id = a.Id,
                LastName = a.LastName,
                FirstName = a.FirstName,
                MiddleName = a.MiddleName
            })

            .ToListAsync();
    }


    [HttpGet("{id}")]
    public async Task<ActionResult<AuthorDto>>
        GetAuthor(int id)
    {
        var author =
            await _context.Authors
                .AsNoTracking()
                .Where(a => a.Id == id)
                .Select(a => new AuthorDto
                {
                    Id = a.Id,
                    LastName = a.LastName,
                    FirstName = a.FirstName,
                    MiddleName = a.MiddleName
                })

                .FirstOrDefaultAsync();


        if (author == null)
        {
            return NotFound();
        }

        return author;
    }


    [HttpPost]
    public async Task<ActionResult<AuthorDto>>
        CreateAuthor(AuthorDto dto)
    {
        var author = new Author
        {
            LastName = dto.LastName,
            FirstName = dto.FirstName,
            MiddleName = dto.MiddleName
        };


        _context.Authors.Add(author);
        await _context.SaveChangesAsync();

        dto.Id = author.Id;
        return CreatedAtAction(
            nameof(GetAuthor),
            new { id = author.Id },
            dto
        );
    }


    [HttpPut("{id}")]
    public async Task<IActionResult>
        UpdateAuthor(
            int id,
            AuthorDto dto)
    {
        var author =
            await _context.Authors
                .FindAsync(id);

        if (author == null)
        {
            return NotFound();
        }

        author.LastName =
            dto.LastName;
        author.FirstName =
            dto.FirstName;
        author.MiddleName =
            dto.MiddleName;

        await _context.SaveChangesAsync();
        return NoContent();
    }


    [HttpDelete("{id}")]
    public async Task<IActionResult>
        DeleteAuthor(int id)
    {
        var author =
            await _context.Authors

                .Include(a => a.Books)

                .FirstOrDefaultAsync(
                    a => a.Id == id
                );


        if (author == null)
        {
            return NotFound();
        }

        author.Books.Clear();
        _context.Authors.Remove(author);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}