const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, UpdateCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({ region: process.env.AWS_REGION || "eu-central-1" });
const docClient = DynamoDBDocumentClient.from(client);

const HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
  "Access-Control-Allow-Methods": "PUT,OPTIONS",
};

exports.handler = async (event) => {
  // TODO: отримай id з event.pathParameters.id
  // TODO: розпарси event.body
  // TODO: оновити запис через UpdateCommand з UpdateExpression
  // TODO: поверни 200 з оновленим об'єктом

  return {
    statusCode: 501,
    headers: HEADERS,
    body: JSON.stringify({ error: "Not implemented" }),
  };
};
