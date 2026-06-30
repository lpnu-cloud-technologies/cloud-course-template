variable "sns_email_endpoint" {
  type        = string
  description = "Email address for SNS alarm notifications"
  default     = ""
}

variable "lambda_memory_size" {
  type    = number
  default = 128
}
