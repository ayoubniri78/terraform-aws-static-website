# Terraform AWS Static Website

A static website hosting infrastructure on AWS using **Amazon S3**, **CloudFront**, and **Origin Access Control (OAC)**, provisioned with Terraform.

## Architecture

- **Amazon S3:** Stores static website files (HTML, CSS, JavaScript).
- **Amazon CloudFront:** Distributes content through a global CDN.
- **Origin Access Control (OAC):** Secures communication between CloudFront and S3.
- **S3 Bucket Policy:** Allows access only from the CloudFront distribution.
- **HTTPS:** Secures communication between users and CloudFront.

## Architecture Diagram

```text
          User / Browser
                |
              HTTPS
                |
                v
        Amazon CloudFront
             (CDN)
                |
          Signed Request
              (OAC)
                |
                v
          Amazon S3
       (Private Bucket)
                |
        Static Website Files
       HTML / CSS / JavaScript
```

## Technologies

- AWS (S3, CloudFront, OAC)
- Terraform
- AWS CLI

## Project Structure

```text
terraform-aws-static-website/
├── architecture/
│   └── image.png
├── terraform/
│   ├── backend.tf
│   ├── locals.tf
│   ├── main.tf
│   ├── output.tf
│   └── provider.tf
└── README.md
```

## Deployment

Initialize Terraform:

```bash
cd terraform
terraform init
```

Review the infrastructure plan:

```bash
terraform plan
```

Deploy the infrastructure:

```bash
terraform apply
```

After deployment, access the website using the CloudFront domain returned by Terraform.

## Cleanup

To avoid unnecessary AWS costs, destroy the infrastructure when it is no longer needed:

```bash
terraform destroy
```

> Make sure the S3 bucket is empty before destroying it.

## Security

- S3 Block Public Access enabled.
- CloudFront OAC with AWS Signature Version 4.
- Private S3 bucket.
- HTTPS redirection enabled.
- Bucket policy restricted to the CloudFront distribution.

---

**Purpose:** Practice Infrastructure as Code (IaC), AWS cloud services, CDN configuration, and secure static website hosting.