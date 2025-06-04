export function getOphelosOrgId(authOrgId: string): string {
  const orgMappings: Record<string, string> = {
    "org_4xmTWmF3MhHntRC3": "org_Z7Aa5X9Dd3yb9TJveM82YV6r",
    "org_WpQv9XUK78pKuWoe" : "org_Z7Aa5X9Dd3yb9TJveM82YV6r", //staging debto -> Warbler
    "org_CluY1Lk3eEf9PjeC" : "org_Z7Aa5X9Dd3yb9TJveM82YV6r", //staging octo -> Warbler
  };
  
  return orgMappings[authOrgId] || '';
}
