import {
    useState
} from "react";

import ReadersPage
    from "./components/ReadersPage";

import AuthorsPage
    from "./components/AuthorsPage";

import BooksPage
    from "./components/BooksPage";

import LoansPage
    from "./components/LoansPage";

import "./App.css";


type Page =
    "readers"
    | "authors"
    | "books"
    | "loans";


function App() {

    const [page, setPage] =
        useState<Page>("readers");


    return (
        <div className="app">

            <header>

                <h1>
                    Library
                </h1>


                <nav>

                    <button
                        onClick={() =>
                            setPage(
                                "readers"
                            )
                        }
                    >
                        Readers
                    </button>


                    <button
                        onClick={() =>
                            setPage(
                                "authors"
                            )
                        }
                    >
                        Authors
                    </button>


                    <button
                        onClick={() =>
                            setPage(
                                "books"
                            )
                        }
                    >
                        Books
                    </button>


                    <button
                        onClick={() =>
                            setPage(
                                "loans"
                            )
                        }
                    >
                        Loans
                    </button>

                </nav>

            </header>


            <main>

                {page === "readers" &&
                    <ReadersPage />}

                {page === "authors" &&
                    <AuthorsPage />}

                {page === "books" &&
                    <BooksPage />}

                {page === "loans" &&
                    <LoansPage />}

            </main>

        </div>
    );
}


export default App;