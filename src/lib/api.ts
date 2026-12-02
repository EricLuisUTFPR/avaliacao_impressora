export type Impressora = {
  id: string;
  marca: string;
  modelo: string;
};

export type ImpressoraInput = Omit<Impressora, "id">;

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ??
  "https://6b0f55e5c997849d0c50a6e1.mockapi.io/impressora"
).replace(/\/$/, "");

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!API_URL) {
    throw new Error(
      "Defina NEXT_PUBLIC_API_URL com o endereço do recurso impressora no mockapi.io."
    );
  }
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    cache: "no-store",
    headers: { "Content-Type": "application/json", ...init?.headers },
  });
  if (!res.ok) {
    throw new Error(
      res.status === 404
        ? "Impressora não encontrada."
        : `Erro ao acessar a API (código ${res.status}).`
    );
  }
  return res.json() as Promise<T>;
}

export const listarImpressoras = () => request<Impressora[]>("");
export const buscarImpressora = (id: string) => request<Impressora>(`/${id}`);
export const criarImpressora = (data: ImpressoraInput) =>
  request<Impressora>("", { method: "POST", body: JSON.stringify(data) });
export const alterarImpressora = (id: string, data: ImpressoraInput) =>
  request<Impressora>(`/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const excluirImpressora = (id: string) =>
  request<Impressora>(`/${id}`, { method: "DELETE" });
