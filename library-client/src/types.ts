export interface Reader {
    id: number;
    libraryCardNumber: string;
    lastName: string;
    firstName: string;
    middleName?: string;
    address: string;
    phone: string;
    birthDate: string;
}


export interface Author {
    id: number;
    lastName: string;
    firstName: string;
    middleName?: string;
}


export interface Book {
    id: number;
    title: string;
    price: number;
    authorIds: number[];
    authors: string[];
}


export interface Loan {
    id: number;
    readerId: number;
    bookId: number;
    reader: string;
    book: string;
    issueDate: string;
    returnDate: string;
}