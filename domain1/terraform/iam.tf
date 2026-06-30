# LAB 1 — TODO: створи IAM roles та policies для Lambda функцій
#
# Кожна Lambda потребує:
# 1. data "aws_iam_policy_document" — дозволи на DynamoDB + CloudWatch Logs
# 2. module "iam_policy_<name>" — terraform-aws-modules/iam/aws//modules/iam-policy
# 3. module "iam_role_<name>"  — terraform-aws-modules/iam/aws//modules/iam-role
#
# Принцип least privilege: кожна Lambda отримує доступ ТІЛЬКИ до своєї таблиці
# і тільки до потрібних операцій (GetItem, PutItem, UpdateItem, DeleteItem, Scan).
#
# Шаблон policy document:
#
# data "aws_iam_policy_document" "get_all_authors" {
#   statement {
#     actions   = ["dynamodb:Scan"]
#     resources = [module.table_author.arn]
#   }
#   statement {
#     actions   = ["logs:CreateLogStream", "logs:PutLogEvents"]
#     resources = ["${aws_cloudwatch_log_group.get_all_authors.arn}:*"]
#   }
# }
