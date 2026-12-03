import {
    useEffect,
    useState
} from "react";

import type {
    Book,
    Loan,
    Reader
} from "../types";

import {
    apiDelete,
    apiGet,
    apiPost,
    apiPut
} from "../api";


function getToday(): string {
    return new Date()
        .toISOString()
        .substring(0, 10);
}


function getReturnDate(): string {
    const date = new Date();

    date.setDate(
        date.getDate() + 14
    );

    return date
        .toISOString()
        .substring(0, 10);
}


export default function LoansPage() {

    // =========================
    // DATA FROM API
    // =========================

    const [loans, setLoans] =
        useState<Loan[]>([]);

    const [readers, setReaders] =
        useState<Reader[]>([]);

    const [books, setBooks] =
        useState<Book[]>([]);


    // =========================
    // FORM
    // =========================

    const [id, setId] =
        useState<number>(0);

    const [readerId, setReaderId] =
        useState<number>(0);

    const [bookId, setBookId] =
        useState<number>(0);

    const [issueDate, setIssueDate] =
        useState<string>(
            getToday()
        );

    const [returnDate, setReturnDate] =
        useState<string>(
            getReturnDate()
        );


    // =========================
    // LOAD DATA
    // =========================

    async function loadData() {

        try {

            const [
                loansData,
                readersData,
                booksData
            ] = await Promise.all([

                apiGet<Loan[]>(
                    "loans"
                ),

                apiGet<Reader[]>(
                    "readers"
                ),

                apiGet<Book[]>(
                    "books"
                )

            ]);


            setLoans(
                loansData
            );

            setReaders(
                readersData
            );

            setBooks(
                booksData
            );

        } catch (error) {

            alert(
                error instanceof Error
                    ? error.message
                    : "Failed to load data."
            );
        }
    }


    useEffect(() => {

        loadData();

    }, []);


    // =========================
    // RESET FORM
    // =========================

    function resetForm() {

        setId(0);

        setReaderId(0);

        setBookId(0);

        setIssueDate(
            getToday()
        );

        setReturnDate(
            getReturnDate()
        );
    }


    // =========================
    // EDIT
    // =========================

    function editLoan(
        loan: Loan
    ) {

        setId(
            loan.id
        );

        setReaderId(
            loan.readerId
        );

        setBookId(
            loan.bookId
        );

        setIssueDate(
            loan.issueDate
                .substring(0, 10)
        );

        setReturnDate(
            loan.returnDate
                .substring(0, 10)
        );


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    // =========================
    // SAVE
    // =========================

    async function saveLoan() {

        if (readerId === 0) {

            alert(
                "Select reader."
            );

            return;
        }


        if (bookId === 0) {

            alert(
                "Select book."
            );

            return;
        }


        if (!issueDate) {

            alert(
                "Select issue date."
            );

            return;
        }


        if (!returnDate) {

            alert(
                "Select return date."
            );

            return;
        }


        if (
            returnDate < issueDate
        ) {

            alert(
                "Return date cannot be earlier than issue date."
            );

            return;
        }


        const data = {

            readerId,
            bookId,
            issueDate,
            returnDate

        };


        try {

            if (id === 0) {

                // CREATE

                await apiPost(
                    "loans",
                    data
                );

            } else {

                // UPDATE

                await apiPut(
                    `loans/${id}`,
                    data
                );
            }


            resetForm();

            await loadData();

        } catch (error) {

            alert(
                error instanceof Error
                    ? error.message
                    : "Failed to save loan."
            );
        }
    }


    // =========================
    // DELETE
    // =========================

    async function deleteLoan(
        loanId: number
    ) {

        const confirmed =
            window.confirm(
                "Delete this loan?"
            );


        if (!confirmed) {
            return;
        }


        try {

            await apiDelete(
                `loans/${loanId}`
            );


            if (id === loanId) {

                resetForm();
            }


            await loadData();

        } catch (error) {

            alert(
                error instanceof Error
                    ? error.message
                    : "Failed to delete loan."
            );
        }
    }


    // =========================
    // UI
    // =========================

    return (

        <div>

            <h2>
                Loans
            </h2>


            <div className="form">


                {/* READER */}

                <div className="field">

                    <label>
                        Reader
                    </label>

                    <select
                        value={readerId}

                        onChange={e =>
                            setReaderId(
                                Number(
                                    e.target.value
                                )
                            )
                        }
                    >

                        <option value={0}>
                            Select reader
                        </option>


                        {readers.map(
                            reader => (

                                <option
                                    key={
                                        reader.id
                                    }

                                    value={
                                        reader.id
                                    }
                                >
                                    {
                                        reader.lastName
                                    }{" "}

                                    {
                                        reader.firstName
                                    }

                                    {
                                        reader.middleName
                                            ? ` ${reader.middleName}`
                                            : ""
                                    }

                                </option>

                            )
                        )}

                    </select>

                </div>


                {/* BOOK */}

                <div className="field">

                    <label>
                        Book
                    </label>

                    <select
                        value={bookId}

                        onChange={e =>
                            setBookId(
                                Number(
                                    e.target.value
                                )
                            )
                        }
                    >

                        <option value={0}>
                            Select book
                        </option>


                        {books.map(
                            book => (

                                <option
                                    key={
                                        book.id
                                    }

                                    value={
                                        book.id
                                    }
                                >
                                    {
                                        book.title
                                    }

                                </option>

                            )
                        )}

                    </select>

                </div>


                {/* ISSUE DATE */}

                <div className="field">

                    <label>
                        Issue date
                    </label>

                    <input
                        type="date"

                        value={
                            issueDate
                        }

                        onChange={e =>
                            setIssueDate(
                                e.target.value
                            )
                        }
                    />

                </div>


                {/* RETURN DATE */}

                <div className="field">

                    <label>
                        Return date
                    </label>

                    <input
                        type="date"

                        value={
                            returnDate
                        }

                        min={
                            issueDate
                        }

                        onChange={e =>
                            setReturnDate(
                                e.target.value
                            )
                        }
                    />

                </div>


                {/* BUTTONS */}

                <div className="form-actions">

                    <button
                        className="primary-button"

                        onClick={
                            saveLoan
                        }
                    >
                        {
                            id === 0
                                ? "Add"
                                : "Save"
                        }
                    </button>


                    {
                        id !== 0 && (

                            <button
                                className="secondary-button"

                                onClick={
                                    resetForm
                                }
                            >
                                Cancel
                            </button>

                        )
                    }

                </div>

            </div>


            {/* TABLE */}

            <table>

                <thead>

                    <tr>

                        <th>
                            Reader
                        </th>

                        <th>
                            Book
                        </th>

                        <th>
                            Issue date
                        </th>

                        <th>
                            Return date
                        </th>

                        <th>
                            Actions
                        </th>

                    </tr>

                </thead>


                <tbody>

                    {
                        loans.length === 0
                            ? (

                                <tr>

                                    <td
                                        colSpan={5}
                                        style={{
                                            textAlign:
                                                "center"
                                        }}
                                    >
                                        No loans found.
                                    </td>

                                </tr>

                            )
                            : (

                                loans.map(
                                    loan => (

                                        <tr
                                            key={
                                                loan.id
                                            }
                                        >

                                            <td>
                                                {
                                                    loan.reader
                                                }
                                            </td>

                                            <td>
                                                {
                                                    loan.book
                                                }
                                            </td>

                                            <td>
                                                {
                                                    loan.issueDate
                                                        .substring(
                                                            0,
                                                            10
                                                        )
                                                }
                                            </td>

                                            <td>
                                                {
                                                    loan.returnDate
                                                        .substring(
                                                            0,
                                                            10
                                                        )
                                                }
                                            </td>

                                            <td>

                                                <button
                                                    onClick={() =>
                                                        editLoan(
                                                            loan
                                                        )
                                                    }
                                                >
                                                    Edit
                                                </button>


                                                <button
                                                    onClick={() =>
                                                        deleteLoan(
                                                            loan.id
                                                        )
                                                    }
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    )
                                )

                            )
                    }

                </tbody>

            </table>

        </div>
    );
}