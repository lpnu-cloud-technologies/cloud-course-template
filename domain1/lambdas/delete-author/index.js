const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, DeleteCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({ region: process.env.AWS_REGION || "eu-central-1" });
const docClient = DynamoDBDocumentClient.from(client);

const HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
  "Access-Control-Allow-Methods": "DELETE,OPTIONS",
};

exports.handler = async (event) => {
  // TODO: отримай id з event.pathParameters.id
  // TODO: видали запис через DeleteCommand
  // TODO: поверни 204 (No Content)

  return {
    statusCode: 501,
    headers: HEADERS,
    body: JSON.stringify({ error: "Not implemented" }),
  };
};
