using LibraryApi.Dtos;
using LibraryApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace LibraryApi.Controllers;

[Route("api/[controller]")]
[ApiController]
public class LoansController : ControllerBase
{
    private readonly LibraryDbContext _context;

    public LoansController(
        LibraryDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<List<LoanDto>>>
        GetLoans()
    {
        return await _context.Loans
            .AsNoTracking()
            .OrderByDescending(
                l => l.IssueDate
            )
            .Select(l => new LoanDto
            {
                Id = l.Id,
                ReaderId = l.ReaderId,
                BookId = l.BookId,
                Reader =
                    l.Reader.LastName + " " +
                    l.Reader.FirstName,

                Book =
                    l.Book.Title,

                IssueDate =
                    l.IssueDate,

                ReturnDate =
                    l.ReturnDate
            })

            .ToListAsync();
    }


    [HttpGet("{id}")]
    public async Task<ActionResult<LoanDto>>
        GetLoan(int id)
    {
        var loan =
            await _context.Loans

                .AsNoTracking()

                .Where(l => l.Id == id)

                .Select(l => new LoanDto
                {
                    Id = l.Id,
                    ReaderId = l.ReaderId,
                    BookId = l.BookId,
                    Reader =
                        l.Reader.LastName + " " +
                        l.Reader.FirstName,

                    Book = l.Book.Title,

                    IssueDate =
                        l.IssueDate,

                    ReturnDate =
                        l.ReturnDate
                })

                .FirstOrDefaultAsync();


        if (loan == null)
        {
            return NotFound();
        }

        return loan;
    }


    [HttpPost]
    public async Task<ActionResult>
        CreateLoan(
            LoanRequest request)
    {
        if (request.ReturnDate <
            request.IssueDate)
        {
            return BadRequest(
                "Return date cannot be earlier than issue date."
            );
        }

        bool readerExists =
            await _context.Readers
                .AnyAsync(
                    r => r.Id ==
                         request.ReaderId
                );

        bool bookExists =
            await _context.Books
                .AnyAsync(
                    b => b.Id ==
                         request.BookId
                );

        if (!readerExists ||
            !bookExists)
        {
            return BadRequest(
                "Invalid reader or book."
            );
        }

        var loan = new Loan
        {
            ReaderId =
                request.ReaderId,
            BookId =
                request.BookId,
            IssueDate =
                request.IssueDate,
            ReturnDate =
                request.ReturnDate
        };


        _context.Loans.Add(loan);
        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetLoan),
            new { id = loan.Id },
            null
        );
    }


    [HttpPut("{id}")]
    public async Task<IActionResult>
        UpdateLoan(
            int id,
            LoanRequest request)
    {
        if (request.ReturnDate <
            request.IssueDate)
        {
            return BadRequest(
                "Invalid dates."
            );
        }

        var loan =
            await _context.Loans
                .FindAsync(id);

        if (loan == null)
        {
            return NotFound();
        }

        loan.ReaderId =
            request.ReaderId;
        loan.BookId =
            request.BookId;
        loan.IssueDate =
            request.IssueDate;
        loan.ReturnDate =
            request.ReturnDate;

        await _context.SaveChangesAsync();
        return NoContent();
    }


    [HttpDelete("{id}")]
    public async Task<IActionResult>
        DeleteLoan(int id)
    {
        var loan =
            await _context.Loans
                .FindAsync(id);


        if (loan == null)
        {
            return NotFound();
        }
        _context.Loans.Remove(loan);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}