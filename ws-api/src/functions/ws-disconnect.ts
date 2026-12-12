import { DeleteCommand } from '@aws-sdk/lib-dynamodb'
import { dynamoDBClient } from '@clients/dynamo.client.ts'
import { env } from '@shared/config/env.ts'
import { response } from '@shared/utils/response.ts'
import type { APIGatewayProxyWebsocketEventV2 } from 'aws-lambda'

export async function handler(event: APIGatewayProxyWebsocketEventV2) {
  const { connectionId } = event.requestContext

  const deleteCommand = new DeleteCommand({
    TableName: env.CONNECTIONS_TABLE,
    Key: {
      connectionId,
    },
  })

  await dynamoDBClient.send(deleteCommand)

  return response({
    statusCode: 200,
  })
}
