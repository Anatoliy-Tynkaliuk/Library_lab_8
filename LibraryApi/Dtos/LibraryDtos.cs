namespace LibraryApi.Dtos;


public class ReaderDto
{
    public int Id { get; set; }
    public string LibraryCardNumber { get; set; } = "";
    public string LastName { get; set; } = "";
    public string FirstName { get; set; } = "";
    public string? MiddleName { get; set; }
    public string Address { get; set; } = "";
    public string Phone { get; set; } = "";
    public DateTime BirthDate { get; set; }
}

public class AuthorDto
{
    public int Id { get; set; }
    public string LastName { get; set; } = "";
    public string FirstName { get; set; } = "";
    public string? MiddleName { get; set; }
}

public class BookDto
{
    public int Id { get; set; }
    public string Title { get; set; } = "";
    public decimal Price { get; set; }
    public List<int> AuthorIds { get; set; } = new();
    public List<string> Authors { get; set; } = new();
}

public class BookRequest
{
    public string Title { get; set; } = "";
    public decimal Price { get; set; }
    public List<int> AuthorIds { get; set; } = new();
}


public class LoanDto
{
    public int Id { get; set; }
    public int ReaderId { get; set; }
    public int BookId { get; set; }
    public string Reader { get; set; } = "";
    public string Book { get; set; } = "";
    public DateTime IssueDate { get; set; }
    public DateTime ReturnDate { get; set; }
}

public class LoanRequest
{
    public int ReaderId { get; set; }
    public int BookId { get; set; }
    public DateTime IssueDate { get; set; }
    public DateTime ReturnDate { get; set; }
}