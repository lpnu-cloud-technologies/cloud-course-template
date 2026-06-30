# LAB 2 — TODO: SNS topic + email subscription + billing alarm
#
# resource "aws_sns_topic" "alerts" {
#   name = "${module.label.id}-alerts"
# }
#
# resource "aws_sns_topic_subscription" "email" {
#   topic_arn = aws_sns_topic.alerts.arn
#   protocol  = "email"
#   endpoint  = var.sns_email_endpoint
# }
#
# Billing alarm (регіон обов'язково us-east-1 для білінгу):
# resource "aws_cloudwatch_metric_alarm" "billing" {
#   provider            = aws.us_east_1   # потрібен окремий provider block
#   alarm_name          = "${module.label.id}-billing"
#   comparison_operator = "GreaterThanOrEqualToThreshold"
#   evaluation_periods  = 1
#   metric_name         = "EstimatedCharges"
#   namespace           = "AWS/Billing"
#   period              = 86400
#   statistic           = "Maximum"
#   threshold           = 5
#   alarm_actions       = [aws_sns_topic.alerts.arn]
#   dimensions = {
#     Currency = "USD"
#   }
# }
