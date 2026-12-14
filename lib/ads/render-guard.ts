/** The /ad-render pages exist only for local exports, never on the live site. */
export function isAdRenderEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  return env.NODE_ENV !== 'production'
}
