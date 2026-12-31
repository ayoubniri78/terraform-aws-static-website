locals {
  website_files = fileset("${path.module}/../www", "*")
  s3_origin_id  = "s3-${aws_s3_bucket.web-bucket.id}"
}