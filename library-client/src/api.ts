export const API_URL =
    "https://localhost:7100/api";


export async function apiGet<T>(
    url: string
): Promise<T> {

    const response =
        await fetch(
            `${API_URL}/${url}`
        );


    if (!response.ok) {
        throw new Error(
            "API request failed"
        );
    }


    return response.json();
}


export async function apiPost(
    url: string,
    data: unknown
) {
    const response =
        await fetch(
            `${API_URL}/${url}`,
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(data)
            }
        );


    if (!response.ok) {
        throw new Error(
            await response.text()
        );
    }
}


export async function apiPut(
    url: string,
    data: unknown
) {
    const response =
        await fetch(
            `${API_URL}/${url}`,
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(data)
            }
        );


    if (!response.ok) {
        throw new Error(
            await response.text()
        );
    }
}


export async function apiDelete(
    url: string
) {
    const response =
        await fetch(
            `${API_URL}/${url}`,
            {
                method: "DELETE"
            }
        );


    if (!response.ok) {
        throw new Error(
            await response.text()
        );
    }
}