import {
    useEffect,
    useState
} from "react";

import type {
    Author
} from "../types";

import {
    apiDelete,
    apiGet,
    apiPost,
    apiPut
} from "../api";


const emptyAuthor: Author = {
    id: 0,
    lastName: "",
    firstName: "",
    middleName: ""
};


export default function AuthorsPage() {

    const [authors, setAuthors] =
        useState<Author[]>([]);

    const [form, setForm] =
        useState<Author>(emptyAuthor);


    async function load() {

        setAuthors(
            await apiGet<Author[]>(
                "authors"
            )
        );
    }


    useEffect(() => {
        load();
    }, []);


    async function save() {

        if (form.id === 0) {

            await apiPost(
                "authors",
                form
            );

        } else {

            await apiPut(
                `authors/${form.id}`,
                form
            );
        }


        setForm(emptyAuthor);

        await load();
    }


    async function remove(id: number) {

        if (!confirm(
            "Delete author?"
        )) {
            return;
        }


        await apiDelete(
            `authors/${id}`
        );

        await load();
    }


    return (
        <div>

            <h2>Authors</h2>


            <div className="form">

                <input
                    placeholder="Last name"
                    value={form.lastName}
                    onChange={e =>
                        setForm({
                            ...form,
                            lastName:
                                e.target.value
                        })
                    }
                />

                <input
                    placeholder="First name"
                    value={form.firstName}
                    onChange={e =>
                        setForm({
                            ...form,
                            firstName:
                                e.target.value
                        })
                    }
                />

                <input
                    placeholder="Middle name"
                    value={form.middleName ?? ""}
                    onChange={e =>
                        setForm({
                            ...form,
                            middleName:
                                e.target.value
                        })
                    }
                />


                <button onClick={save}>
                    {form.id === 0
                        ? "Add"
                        : "Save"}
                </button>

            </div>


            <table>

                <thead>
                    <tr>
                        <th>Last name</th>
                        <th>First name</th>
                        <th>Middle name</th>
                        <th></th>
                    </tr>
                </thead>


                <tbody>

                    {authors.map(author => (

                        <tr key={author.id}>

                            <td>
                                {author.lastName}
                            </td>

                            <td>
                                {author.firstName}
                            </td>

                            <td>
                                {author.middleName}
                            </td>

                            <td>

                                <button
                                    onClick={() =>
                                        setForm(author)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        remove(
                                            author.id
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