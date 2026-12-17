
const host = "http://localhost:8081";
const search = async (url: string) => {
        const response = await fetch(`${host}/${url}`, {headers: { 'accept': 'application/json' }});
        const data = await response.json();
        return data;
    }

// services/index.ts
const save = async (url: string, data: any) => {
    const response = await fetch(`${host}/${url}`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    const result = await response.json();
    return { ok: response.ok, data: result };
}


    export { search, save };