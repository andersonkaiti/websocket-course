import { ApiGatewayManagementApiClient } from '@aws-sdk/client-apigatewaymanagementapi'
import { env } from '@shared/config/env.ts'

export const apiGatewayClient = new ApiGatewayManagementApiClient({
  endpoint: env.WEBSOCKETS_API,
})
