const API_BASE = import.meta.env.VITE_API_BASE as string;
const ASSETS_BASE = import.meta.env.VITE_ASSETS_BASE as string;

export function assetsUrl(path?: string) {
  if (!path) return '';
  return `${ASSETS_BASE}${path}`;
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), 10000); // timeout 10s

  try {
    const res = await fetch(url, { signal: controller.signal, ...init });
    if (!res.ok) throw new Error(`HTTP ${res.status} - ${res.statusText}`);
    return await res.json() as T;
  } finally {
    clearTimeout(id);
  }
}

export async function getHeros(params = 'populate=*') {
  const url = `${API_BASE}/heroes?${params}`;
  return request<{ data: any[] }>(url);
}

export async function getContentAligns(params = 'populate=*') {
  const url = `${API_BASE}/content-aligns?${params}`;
  return request<{ data: any[] }>(url);
}
