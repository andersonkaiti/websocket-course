import { PutCommand } from '@aws-sdk/lib-dynamodb'
import { dynamoDBClient } from '@clients/dynamo.client.ts'
import { env } from '@shared/config/env.ts'
import { response } from '@shared/utils/response.ts'
import type { APIGatewayProxyWebsocketEventV2 } from 'aws-lambda'

export async function handler(event: APIGatewayProxyWebsocketEventV2) {
  const { connectionId, connectedAt } = event.requestContext

  const putCommand = new PutCommand({
    TableName: env.CONNECTIONS_TABLE,
    Item: {
      connectionId,
      connectedAt,
    },
  })

  await dynamoDBClient.send(putCommand)

  return response({
    statusCode: 200,
  })
}
