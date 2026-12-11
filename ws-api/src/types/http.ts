export namespace Http {
  export interface Response {
    body?: Record<string, unknown>
    headers?: Record<string, unknown>
    statusCode: number
  }
}
