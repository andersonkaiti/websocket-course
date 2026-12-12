import type { WebSocket } from '@app-types/websocket.ts'
import type { APIGatewayProxyResultV2 } from 'aws-lambda'

export function response({
  statusCode = 200,
}: WebSocket.Response): APIGatewayProxyResultV2 {
  return {
    statusCode,
  }
}
