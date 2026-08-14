const codespaceName = import.meta.env.VITE_CODESPACE_NAME;

const API_BASE_URL = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev/api`
  : 'http://localhost:8000/api';

export function buildApiUrl(resource) {
  return `${API_BASE_URL}/${resource}/`;
}

export function normalizeCollectionResponse(payload) {
  if (Array.isArray(payload)) {
    return { items: payload, total: payload.length, pagination: null };
  }

  const items =
    payload?.items ??
    payload?.data?.items ??
    payload?.data ??
    payload?.results ??
    payload?.docs ??
    [];

  const list = Array.isArray(items) ? items : [];
  const pagination = {
    page: payload?.page ?? payload?.currentPage ?? payload?.pagination?.page ?? null,
    pageSize:
      payload?.pageSize ?? payload?.limit ?? payload?.pagination?.pageSize ?? null,
    total:
      payload?.total ?? payload?.totalItems ?? payload?.count ?? payload?.pagination?.total ?? null,
    totalPages:
      payload?.totalPages ?? payload?.pages ?? payload?.pagination?.totalPages ?? null,
  };

  const hasPagination = Object.values(pagination).some((value) => value !== null);

  return {
    items: list,
    total: list.length,
    pagination: hasPagination ? pagination : null,
  };
}

export function getApiBaseUrl() {
  return API_BASE_URL;
}
