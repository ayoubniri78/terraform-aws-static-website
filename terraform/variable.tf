variable "bucket-name" {
  type    = string
  default = "tutto-web-static"
}

variable "bucket_prefix" {
  description = "Prefix for the S3 bucket name."
  type        = string
  default     = "my-static-website-"
}