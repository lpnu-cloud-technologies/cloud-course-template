const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({ region: process.env.AWS_REGION || "eu-central-1" });
const docClient = DynamoDBDocumentClient.from(client);

const HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
  "Access-Control-Allow-Methods": "GET,OPTIONS",
};

exports.handler = async (event) => {
  // TODO: отримай id з event.pathParameters.id
  // TODO: зроби GetCommand по TABLE_NAME та id
  // TODO: якщо Item не знайдено — поверни 404
  // TODO: якщо знайдено — поверни 200 з Item

  return {
    statusCode: 501,
    headers: HEADERS,
    body: JSON.stringify({ error: "Not implemented" }),
  };
};
