# LAB 1 — CloudWatch Log Groups для Lambda функцій
# TODO: додай log group для кожної Lambda функції
#
# resource "aws_cloudwatch_log_group" "get_all_authors" {
#   name              = "/aws/lambda/${module.label_lambda_get_all_authors.id}"
#   retention_in_days = 7
# }

# LAB 2 — TODO: CloudWatch Metric Alarms
# Створи алерти на Lambda Errors та Throttles
#
# resource "aws_cloudwatch_metric_alarm" "lambda_errors" {
#   alarm_name          = "${module.label.id}-lambda-errors"
#   comparison_operator = "GreaterThanOrEqualToThreshold"
#   evaluation_periods  = 1
#   metric_name         = "Errors"
#   namespace           = "AWS/Lambda"
#   period              = 300
#   statistic           = "Sum"
#   threshold           = 5
#   alarm_actions       = [aws_sns_topic.alerts.arn]
#   treat_missing_data  = "notBreaching"
# }
