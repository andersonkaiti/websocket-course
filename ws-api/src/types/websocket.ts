export namespace WebSocket {
  export interface Response {
    statusCode: number
  }

  export type RouteKey = '$connect' | '$disconnect'
}
