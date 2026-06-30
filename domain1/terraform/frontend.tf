# LAB 2 — TODO: S3 bucket для хостингу фронтенду + CloudFront distribution
#
# Кроки:
# 1. Збілдити фронт: cd ../../domain2/frontend && npm run build
# 2. Оновити serverUrl.js на URL API Gateway перед білдом
# 3. Завантажити build/ на S3 через aws_s3_object або aws s3 sync
#
# module "label_frontend" {
#   source  = "cloudposse/label/null"
#   version = "0.25.0"
#   context = module.label.context
#   name    = "frontend"
# }
#
# module "frontend_s3" {
#   source  = "terraform-aws-modules/s3-bucket/aws"
#   version = "5.12.0"
#   bucket  = module.label_frontend.id
#   force_destroy = true
# }
#
# module "cdn" {
#   source              = "terraform-aws-modules/cloudfront/aws"
#   version             = "6.4.1"
#   default_root_object = "index.html"
#   enabled             = true
#   is_ipv6_enabled     = true
#   price_class         = "PriceClass_100"
#   ...
# }
#
# Не забудь: S3 bucket policy для OAC (Origin Access Control)
