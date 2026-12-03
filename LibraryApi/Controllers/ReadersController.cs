using LibraryApi.Dtos;
using LibraryApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace LibraryApi.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ReadersController : ControllerBase
{
    private readonly LibraryDbContext _context;

    public ReadersController(
        LibraryDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<ActionResult<List<ReaderDto>>>
        GetReaders()
    {
        return await _context.Readers
            .AsNoTracking()
            .OrderBy(r => r.LastName)
            .Select(r => new ReaderDto
            {
                Id = r.Id,
                LibraryCardNumber =
                    r.LibraryCardNumber,

                LastName = r.LastName,
                FirstName = r.FirstName,
                MiddleName = r.MiddleName,
                Address = r.Address,
                Phone = r.Phone,
                BirthDate = r.BirthDate
            })

            .ToListAsync();
    }


    [HttpGet("{id}")]
    public async Task<ActionResult<ReaderDto>>
        GetReader(int id)
    {
        var reader =
            await _context.Readers
                .AsNoTracking()

                .Where(r => r.Id == id)

                .Select(r => new ReaderDto
                {
                    Id = r.Id,

                    LibraryCardNumber =
                        r.LibraryCardNumber,
                    LastName = r.LastName,
                    FirstName = r.FirstName,
                    MiddleName = r.MiddleName,
                    Address = r.Address,
                    Phone = r.Phone,
                    BirthDate = r.BirthDate
                })

                .FirstOrDefaultAsync();


        if (reader == null)
        {
            return NotFound();
        }

        return reader;
    }


    [HttpPost]
    public async Task<ActionResult<Reader>>
        CreateReader(ReaderDto dto)
    {
        var reader = new Reader
        {
            LibraryCardNumber =
                dto.LibraryCardNumber,
            LastName = dto.LastName,
            FirstName = dto.FirstName,
            MiddleName = dto.MiddleName,
            Address = dto.Address,
            Phone = dto.Phone,
            BirthDate = dto.BirthDate
        };


        _context.Readers.Add(reader);
        await _context.SaveChangesAsync();

        dto.Id = reader.Id;

        return CreatedAtAction(
            nameof(GetReader),
            new { id = reader.Id },
            dto
        );
    }

    [HttpPut("{id}")]
    public async Task<IActionResult>
        UpdateReader(
            int id,
            ReaderDto dto)
    {
        var reader =
            await _context.Readers
                .FindAsync(id);


        if (reader == null)
        {
            return NotFound();
        }

        reader.LibraryCardNumber =
            dto.LibraryCardNumber;
        reader.LastName =
            dto.LastName;
        reader.FirstName =
            dto.FirstName;
        reader.MiddleName =
            dto.MiddleName;
        reader.Address =
            dto.Address;
        reader.Phone =
            dto.Phone;

        reader.BirthDate =
            dto.BirthDate;


        await _context.SaveChangesAsync();
        return NoContent();
    }


    [HttpDelete("{id}")]
    public async Task<IActionResult>
        DeleteReader(int id)
    {
        bool hasLoans =
            await _context.Loans
                .AnyAsync(
                    l => l.ReaderId == id
                );


        if (hasLoans)
        {
            return Conflict(
                "Reader has loan records."
            );
        }


        var reader =
            await _context.Readers
                .FindAsync(id);


        if (reader == null)
        {
            return NotFound();
        }

        _context.Readers.Remove(reader);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}