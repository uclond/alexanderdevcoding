export const basePath = process.env.GITHUB_PAGES === "true" ? "/alexanderdevcoding" : "";

export function withBasePath(path: string) {
  return `${basePath}${path}`;
}
