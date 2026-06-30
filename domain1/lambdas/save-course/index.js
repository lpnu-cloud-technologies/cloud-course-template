const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, PutCommand } = require("@aws-sdk/lib-dynamodb");
const { randomUUID } = require("crypto");

const client = new DynamoDBClient({ region: process.env.AWS_REGION || "eu-central-1" });
const docClient = DynamoDBDocumentClient.from(client);

const HEADERS = {
  "Content-Type": "application/json",
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
  "Access-Control-Allow-Methods": "POST,OPTIONS",
};

exports.handler = async (event) => {
  // TODO: розпарси event.body (JSON.parse)
  // Очікувані поля: title, authorId, length, category
  // TODO: згенеруй id через randomUUID()
  // TODO: збережи новий course через PutCommand
  // TODO: поверни 201 з збереженим об'єктом

  return {
    statusCode: 501,
    headers: HEADERS,
    body: JSON.stringify({ error: "Not implemented" }),
  };
};
