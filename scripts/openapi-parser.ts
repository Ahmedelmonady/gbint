interface OpenApiDoc {
  paths: Record<string, Record<string, { summary?: string; tags?: string[] }>>;
}

export interface ApiEndpointEntry {
  method: string;
  path: string;
  summary: string;
  tags: string[];
}

/// <summary> Parses OpenAPI spec and extracts all v4.0 integration endpoints </summary>
export function parseIntegrationEndpoints(json: string): ApiEndpointEntry[] {
  const doc: OpenApiDoc = JSON.parse(json);
  const endpoints: ApiEndpointEntry[] = [];
  const integrationPrefix = '/api/v4.0/integrations';

  for (const [path, methods] of Object.entries(doc.paths ?? {})) {
    if (!path.startsWith(integrationPrefix)) continue;

    for (const [method, op] of Object.entries(methods)) {
      if (!['get', 'post', 'put', 'delete', 'patch'].includes(method)) continue;

      endpoints.push({
        method: method.toUpperCase(),
        path,
        summary: op.summary ?? '',
        tags: op.tags ?? [],
      });
    }
  }

  return endpoints;
}
