# LAB 1 — TODO: опиши API Gateway REST API
#
# Потрібні endpoints:
#
# /authors
#   GET    → lambda_get_all_authors
#   POST   → lambda_save_author
#   OPTIONS → MOCK (для CORS)
#
# /authors/{id}
#   GET    → lambda_get_author_by_id
#   PUT    → lambda_update_author
#   DELETE → lambda_delete_author
#   OPTIONS → MOCK (для CORS)
#
# /courses
#   GET    → lambda_get_all_courses
#   POST   → lambda_save_course
#   OPTIONS → MOCK (для CORS)
#
# /courses/{id}
#   GET    → lambda_get_course_by_id
#   PUT    → lambda_update_course
#   DELETE → lambda_delete_course
#   OPTIONS → MOCK (для CORS)
#
# Не забудь:
# - aws_api_gateway_rest_api
# - aws_api_gateway_deployment + aws_api_gateway_stage
# - aws_api_gateway_request_validator для POST/PUT
# - CORS headers у method_response та integration_response
# - module "cors" (squidfunk/api-gateway-enable-cors/aws) для кожного resource
