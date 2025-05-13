export function getOphelosOrgId(authOrgId: string): string {
  const orgMappings: Record<string, string> = {
    'org_4xmTWmF3MhHntRC3': "org_Z7Aa5X9Dd3yb9TJveM82YV6r",
  };
  
  return orgMappings[authOrgId] || '';
}
