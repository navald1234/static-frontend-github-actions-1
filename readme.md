# Static Frontend Deployment using AWS S3, CloudFront & GitHub Actions

## Project Overview

This project demonstrates an automated CI/CD pipeline for deploying a static frontend website to AWS using GitHub Actions.

The frontend application is a responsive **Student Dashboard** built using HTML, CSS and JavaScript.

Whenever code is pushed to the `dev` branch, GitHub Actions automatically authenticates with AWS using GitHub OIDC, retrieves infrastructure details from Terraform remote state, uploads frontend files to Amazon S3 and invalidates the CloudFront cache.

This approach provides automated frontend deployment without requiring permanent AWS access keys.

## Architecture

The project uses the following architecture:

```text
              Developer
                  |
                  v
           GitHub Repository
                  |
             Push to dev
                  |
                  v
           GitHub Actions
                  |
                  v
             GitHub OIDC
                  |
                  v
              AWS IAM
                  |
          Temporary Credentials
                  |
                  v
          Read Terraform State
                  |
                  v
        Retrieve Infrastructure
               Outputs
                  |
          +-------+-------+
          |               |
          v               v
       S3 Bucket     CloudFront ID
          |
          v
     Upload Frontend
      HTML / CSS / JS
          |
          v
   CloudFront Invalidation
          |
          v
    CloudFront Distribution
          |
          v
    Custom Domain / HTTPS
          |
          v
      Live Website
```

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend interactions |
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | CI/CD automation |
| GitHub OIDC | Secure AWS authentication |
| AWS IAM | Identity and access management |
| Amazon S3 | Static website file storage |
| Amazon CloudFront | CDN and content delivery |
| AWS CLI | Automated deployment |
| Terraform | Infrastructure outputs and state |

## Project Structure

```text
static-frontend-github-actions-1/
│
├── .github/
│   └── workflows/
│       └── ci-dev.yml
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

## Frontend Application

The project includes a Student Dashboard interface.

### Features

- Responsive student dashboard.
- Sidebar navigation.
- Dashboard overview.
- Student CGPA information.
- Attendance information.
- Course progress tracking.
- Assignment tracking.
- Grades overview.
- Interactive student profile update form.
- JavaScript-based navigation and interactions.

### Frontend Technologies

**HTML:** Provides the structure of the dashboard.

**CSS:** Provides the dashboard layout, styling, responsive design and visual components.

**JavaScript:** Handles sidebar navigation and dynamically updates student dashboard information.

## CI/CD Pipeline

The GitHub Actions workflow is located at:

`.github/workflows/ci-dev.yml`

### Pipeline Trigger

The workflow supports:

- Automatic deployment when code is pushed to the `dev` branch.
- Manual deployment using GitHub Actions workflow dispatch.

### Deployment Process

**Step 1: Checkout Repository**

GitHub Actions downloads the latest source code.

**Step 2: GitHub OIDC Authentication**

GitHub requests an OIDC token and assumes the configured AWS IAM role.

**Step 3: Verify AWS Identity**

AWS CLI verifies the authenticated identity using:

```bash
aws sts get-caller-identity
```

**Step 4: Download Terraform State**

The pipeline retrieves the existing Terraform state file from Amazon S3:

```bash
aws s3 cp \
  s3://terraform-backend-tfstate-day-05/frontend/static/dev/terraform.tfstate \
  terraform.tfstate
```

**Step 5: Read Terraform Outputs**

The pipeline extracts the following values:

- S3 bucket name.
- CloudFront distribution ID.
- Frontend URL.

**Step 6: Upload Frontend Files**

The frontend files are synchronized with the S3 bucket:

```bash
aws s3 sync frontend/ s3://$S3_BUCKET_NAME --delete
```

The `--delete` option removes files from the destination that no longer exist in the frontend source directory.

**Step 7: CloudFront Cache Invalidation**

After uploading the files, the pipeline invalidates the CloudFront cache:

```bash
aws cloudfront create-invalidation \
  --distribution-id $CLOUDFRONT_DISTRIBUTION_ID \
  --paths "/*"
```

This allows CloudFront to retrieve updated website content from the S3 origin.

## GitHub Actions Configuration

Navigate to:

**GitHub Repository → Settings → Secrets and variables → Actions**

Configure the following under the `Development` environment:

| Type | Name | Description |
|---|---|---|
| Secret | `AWS_ROLE_ARN` | Frontend IAM role ARN |
| Variable | `AWS_REGION` | AWS region for deployment |

The IAM role must trust the correct GitHub OIDC identity and have the required permissions to:

- Access the Terraform state object.
- Read the required S3 infrastructure outputs.
- Upload and synchronize frontend files.
- Create CloudFront invalidations.

## Deployment Instructions

### Prerequisites

- AWS account.
- GitHub account.
- Git installed.
- AWS CLI.
- Configured GitHub OIDC provider and IAM role.
- Existing S3 frontend bucket.
- Existing CloudFront distribution.
- Terraform state containing the required frontend outputs.

### Step 1: Clone Repository

```bash
git clone https://github.com/navald1234/static-frontend-github-actions-1.git

cd static-frontend-github-actions-1
```

### Step 2: Switch to Development Branch

```bash
git checkout dev
```

### Step 3: Make Frontend Changes

Update the required files inside the `frontend/` directory.

### Step 4: Push Changes

```bash
git add .

git commit -m "Updated frontend website"

git push origin dev
```

### Step 5: Monitor Deployment

1. Open the GitHub repository.
2. Navigate to the Actions tab.
3. Select `Frontend CI/CD (Development)`.
4. Open the latest workflow run.
5. Monitor each deployment step.

After successful completion, visit your configured CloudFront frontend URL to verify the latest changes.

## Security Best Practices

- Use GitHub OIDC for AWS authentication.
- Avoid storing permanent AWS access keys in GitHub.
- Use dedicated IAM roles with least-privilege permissions.
- Protect Terraform state files.
- Keep the S3 bucket private.
- Use CloudFront Origin Access Control.
- Enable HTTPS through ACM.
- Protect the GitHub `dev` branch and workflow configuration.

## Project Benefits

- Automated static website deployment.
- Secure AWS authentication through OIDC.
- No manual S3 file uploads.
- Automatic CloudFront cache invalidation.
- Terraform-based infrastructure integration.
- Faster frontend release process.
- Repeatable CI/CD deployment workflow.

## Learning Outcomes

Through this project, I gained practical experience in:

- Building a static frontend application.
- Creating GitHub Actions CI/CD workflows.
- Integrating GitHub OIDC with AWS IAM.
- Deploying frontend files to Amazon S3.
- Reading Terraform outputs from remote state.
- Automating AWS CLI commands.
- Managing CloudFront cache invalidation.
- Implementing automated cloud deployment.

## Author

**Naval Dhake**

GitHub: [@navald1234](https://github.com/navald1234)

LinkedIn: [Naval Dhake](https://www.linkedin.com/in/naval-dhake/)

---

*Built to demonstrate secure and automated static website deployment using GitHub Actions, AWS S3, CloudFront and Terraform.*