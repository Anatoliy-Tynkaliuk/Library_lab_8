import {
    useEffect,
    useState
} from "react";

import type {
    Reader
} from "../types";

import {
    apiDelete,
    apiGet,
    apiPost,
    apiPut
} from "../api";


const emptyReader: Reader = {
    id: 0,
    libraryCardNumber: "",
    lastName: "",
    firstName: "",
    middleName: "",
    address: "",
    phone: "",
    birthDate: "2006-01-01"
};


export default function ReadersPage() {

    const [readers, setReaders] =
        useState<Reader[]>([]);

    const [form, setForm] =
        useState<Reader>(emptyReader);


    async function loadReaders() {

        const data =
            await apiGet<Reader[]>(
                "readers"
            );

        setReaders(data);
    }


    useEffect(() => {
        loadReaders();
    }, []);


    function edit(reader: Reader) {

        setForm({
            ...reader,

            birthDate:
                reader.birthDate
                    .substring(0, 10)
        });
    }


    async function save() {

        if (form.id === 0) {

            await apiPost(
                "readers",
                form
            );

        } else {

            await apiPut(
                `readers/${form.id}`,
                form
            );
        }


        setForm(emptyReader);

        await loadReaders();
    }


    async function remove(id: number) {

        if (!confirm(
            "Delete reader?"
        )) {
            return;
        }


        try {

            await apiDelete(
                `readers/${id}`
            );

            await loadReaders();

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

            <h2>Readers</h2>


            <div className="form">

                <input
                    placeholder="Library card"
                    value={form.libraryCardNumber}
                    onChange={e =>
                        setForm({
                            ...form,
                            libraryCardNumber:
                                e.target.value
                        })
                    }
                />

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

                <input
                    placeholder="Address"
                    value={form.address}
                    onChange={e =>
                        setForm({
                            ...form,
                            address:
                                e.target.value
                        })
                    }
                />

                <input
                    placeholder="Phone"
                    value={form.phone}
                    onChange={e =>
                        setForm({
                            ...form,
                            phone:
                                e.target.value
                        })
                    }
                />

                <input
                    type="date"
                    value={form.birthDate}
                    onChange={e =>
                        setForm({
                            ...form,
                            birthDate:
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
                        <th>Card</th>
                        <th>Name</th>
                        <th>Birth date</th>
                        <th>Address</th>
                        <th>Phone</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {readers.map(reader => (

                        <tr key={reader.id}>

                            <td>
                                {reader.libraryCardNumber}
                            </td>

                            <td>
                                {reader.lastName}{" "}
                                {reader.firstName}{" "}
                                {reader.middleName}
                            </td>

                            <td>
                                {reader.birthDate
                                    ? new Date(
                                        reader.birthDate
                                    ).toLocaleDateString(
                                        "uk-UA"
                                    )
                                    : ""}
                            </td>
                            <td>
                                {reader.address}
                            </td>

                            <td>
                                {reader.phone}
                            </td>

                            <td>

                                <button
                                    onClick={() =>
                                        edit(reader)
                                    }
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        remove(
                                            reader.id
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