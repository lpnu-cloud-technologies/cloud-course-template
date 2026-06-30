# LAB 1 — TODO: опиши Lambda функції для courses та authors
#
# Для кожної Lambda потрібно:
# 1. module "label_lambda_<name>" — для іменування
# 2. module "lambda_<name>" з terraform-aws-modules/lambda/aws
# 3. Підключити до API Gateway через allowed_triggers
#
# Шаблон:
#
# module "label_lambda_get_all_authors" {
#   source  = "cloudposse/label/null"
#   version = "0.25.0"
#   name    = "get-all-authors"
#   context = module.label.context
# }
#
# module "lambda_get_all_authors" {
#   source        = "terraform-aws-modules/lambda/aws"
#   version       = "8.7.0"
#   function_name = module.label_lambda_get_all_authors.id
#   handler       = "index.handler"
#   runtime       = "nodejs24.x"
#   create_role   = false
#   lambda_role   = module.iam_role_get_all_authors.arn
#   source_path   = "../lambdas/get-all-authors"
#   environment_variables = {
#     TABLE_NAME = module.table_author.id
#   }
#   create_current_version_allowed_triggers = false
#   allowed_triggers = {
#     apigw = {
#       service    = "apigateway"
#       source_arn = "${aws_api_gateway_rest_api.this.execution_arn}/*/GET/authors"
#     }
#   }
# }
#
# Потрібні Lambda функції (Lab 1):
# Authors: get-all-authors, get-author-by-id, save-author, update-author, delete-author
# Courses: get-all-courses, get-course-by-id, save-course, update-course, delete-course
