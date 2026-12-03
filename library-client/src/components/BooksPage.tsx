import {
    useEffect,
    useState
} from "react";

import type {
    Author,
    Book
} from "../types";

import {
    apiDelete,
    apiGet,
    apiPost,
    apiPut
} from "../api";


export default function BooksPage() {

    const [books, setBooks] =
        useState<Book[]>([]);

    const [authors, setAuthors] =
        useState<Author[]>([]);


    const [id, setId] =
        useState(0);

    const [title, setTitle] =
        useState("");

    const [price, setPrice] =
        useState(0);

    const [authorIds, setAuthorIds] =
        useState<number[]>([]);


    async function load() {

        setBooks(
            await apiGet<Book[]>(
                "books"
            )
        );

        setAuthors(
            await apiGet<Author[]>(
                "authors"
            )
        );
    }


    useEffect(() => {
        load();
    }, []);


    function edit(book: Book) {

        setId(book.id);

        setTitle(book.title);

        setPrice(book.price);

        setAuthorIds(
            book.authorIds
        );
    }


    function changeAuthor(
        authorId: number
    ) {

        if (
            authorIds.includes(
                authorId
            )
        ) {

            setAuthorIds(
                authorIds.filter(
                    x => x !== authorId
                )
            );

        } else {

            setAuthorIds([
                ...authorIds,
                authorId
            ]);
        }
    }


    async function save() {

        const data = {
            title,
            price,
            authorIds
        };


        if (id === 0) {

            await apiPost(
                "books",
                data
            );

        } else {

            await apiPut(
                `books/${id}`,
                data
            );
        }


        setId(0);

        setTitle("");

        setPrice(0);

        setAuthorIds([]);


        await load();
    }


    async function remove(bookId: number) {

        if (!confirm(
            "Delete book?"
        )) {
            return;
        }


        try {

            await apiDelete(
                `books/${bookId}`
            );

            await load();

        } catch (error) {

            alert(
                error instanceof Error
                    ? error.message
                    : "Error"
            );
        }
    }


    return (
        <div>

            <h2>Books</h2>


            <div className="form">

                <input
                    placeholder="Title"
                    value={title}
                    onChange={e =>
                        setTitle(
                            e.target.value
                        )
                    }
                />


                <div className="field">
    <label>Price</label>

    <input
        type="text"
        inputMode="decimal"
        placeholder="Enter price"
        value={price === 0 ? "" : price}
        onChange={e => {
            const value =
                e.target.value.replace(",", ".");

            if (
                value === "" ||
                /^\d*\.?\d{0,2}$/.test(value)
            ) {
                setPrice(
                    value === ""
                        ? 0
                        : Number(value)
                );
            }
        }}
    />
</div>


                <strong>
                    Authors
                </strong>


                {authors.map(author => (

                    <label key={author.id}>

                        <input
                            type="checkbox"

                            checked={
                                authorIds.includes(
                                    author.id
                                )
                            }

                            onChange={() =>
                                changeAuthor(
                                    author.id
                                )
                            }
                        />

                        {author.lastName}{" "}
                        {author.firstName}

                    </label>

                ))}


                <button onClick={save}>
                    {id === 0
                        ? "Add"
                        : "Save"}
                </button>

            </div>


            <table>

                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Authors</th>
                        <th>Price</th>
                        <th></th>
                    </tr>
                </thead>

                <tbody>

                    {books.map(book => (

                        <tr key={book.id}>

                            <td>
                                {book.title}
                            </td>

                            <td>
                                {book.authors.join(
                                    ", "
                                )}
                            </td>

                            <td>
                                {book.price}
                            </td>

                            <td>

                                <button
                                    onClick={() =>
                                        edit(book)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        remove(
                                            book.id
                                        )
                                    }
                                >
                                    Delete
                                </button>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}