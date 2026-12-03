using LibraryApi.Dtos;
using LibraryApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace LibraryApi.Controllers;

[Route("api/[controller]")]
[ApiController]
public class BooksController : ControllerBase
{
    private readonly LibraryDbContext _context;
    public BooksController(
        LibraryDbContext context)
    {
        _context = context;
    }


    [HttpGet]
    public async Task<ActionResult<List<BookDto>>>
        GetBooks()
    {
        return await _context.Books
            .AsNoTracking()
            .OrderBy(b => b.Title)
            .Select(b => new BookDto
            {
                Id = b.Id,
                Title = b.Title,
                Price = b.Price,
                AuthorIds =
                    b.Authors
                        .Select(a => a.Id)
                        .ToList(),

                Authors =
                    b.Authors
                        .Select(a =>
                            a.LastName + " " +
                            a.FirstName
                        )
                        .ToList()
            })

            .ToListAsync();
    }


    [HttpGet("{id}")]
    public async Task<ActionResult<BookDto>>
        GetBook(int id)
    {
        var book =
            await _context.Books
                .AsNoTracking()
                .Where(b => b.Id == id)
                .Select(b => new BookDto
                {
                    Id = b.Id,
                    Title = b.Title,
                    Price = b.Price,
                    AuthorIds =
                        b.Authors
                            .Select(a => a.Id)
                            .ToList(),

                    Authors =
                        b.Authors
                            .Select(a =>
                                a.LastName + " " +
                                a.FirstName
                            )
                            .ToList()
                })

                .FirstOrDefaultAsync();


        if (book == null)
        {
            return NotFound();
        }

        return book;
    }


    [HttpPost]
    public async Task<ActionResult<BookDto>>
        CreateBook(BookRequest request)
    {
        var authors =
            await _context.Authors

                .Where(a =>
                    request.AuthorIds
                        .Contains(a.Id)
                )

                .ToListAsync();


        var book = new Book
        {
            Title = request.Title,
            Price = request.Price,
            Authors = authors
        };


        _context.Books.Add(book);
        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetBook),
            new { id = book.Id },
            null
        );
    }


    [HttpPut("{id}")]
    public async Task<IActionResult>
        UpdateBook(
            int id,
            BookRequest request)
    {
        var book =
            await _context.Books

                .Include(b => b.Authors)

                .FirstOrDefaultAsync(
                    b => b.Id == id
                );


        if (book == null)
        {
            return NotFound();
        }


        book.Title =
            request.Title;

        book.Price =
            request.Price;

        book.Authors.Clear();

        var authors =
            await _context.Authors

                .Where(a =>
                    request.AuthorIds
                        .Contains(a.Id)
                )
                .ToListAsync();

        foreach (var author in authors)
        {
            book.Authors.Add(author);
        }

        await _context.SaveChangesAsync();
        return NoContent();
    }


    [HttpDelete("{id}")]
    public async Task<IActionResult>
        DeleteBook(int id)
    {
        bool hasLoans =
            await _context.Loans
                .AnyAsync(
                    l => l.BookId == id
                );


        if (hasLoans)
        {
            return Conflict(
                "Book has loan records."
            );
        }


        var book =
            await _context.Books

                .Include(b => b.Authors)

                .FirstOrDefaultAsync(
                    b => b.Id == id
                );


        if (book == null)
        {
            return NotFound();
        }

        book.Authors.Clear();
        _context.Books.Remove(book);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}