# NDMSTR AWS infrastructure

This template keeps the website serverless:

- `FormsApi` is an API Gateway HTTP API.
- `FormsFunction` is a Node.js 20 Lambda function that sends structured HTML and plain-text messages through Amazon SES.
- `MediaBucket` is a private, encrypted, versioned S3 bucket for summit photographs, publications and future uploads.

## Before deployment

1. Verify `contact@ndmstr.com` as the sender in Amazon SES. If the AWS account is still in the SES sandbox, verify both `mekarans@yahoo.com` and `clintonemenari1@gmail.com` as recipients too, or request production access.
2. Deploy in the AWS region selected for the website:

```bash
sam build --template-file infra/template.yaml
sam deploy --guided --template-file .aws-sam/build/template.yaml
```

3. Copy the `FormsEndpoint` output into the hosting environment as `NEXT_PUBLIC_FORMS_ENDPOINT`.
   If the site uses the built-in Next.js `/api/forms` route instead, configure these Amplify
   server environment variables: `SES_FORM_ENABLED=true`, `SES_REGION=eu-central-1`,
   `FORM_SENDER=contact@ndmstr.com`, and
   `FORM_RECIPIENT=mekarans@yahoo.com,clintonemenari1@gmail.com`.
4. Upload media with an authenticated S3 workflow. The bucket remains private; public access should be served through CloudFront or signed URLs rather than opening the bucket.

The Lambda uses the visitor's email only as `Reply-To`; it is never used as the sender. This keeps SES sender verification and form replies predictable.

## Website protection

- The Amplify app is attached to the global CloudFront-scope WAF ACL in `infra/ndmstr-waf.json`.
- The ACL uses AWS managed reputation/common-protection/bad-input rules and limits each IP to 300 requests per five minutes.
- The forms also use server-side validation, a honeypot and application rate limiting.
- Optional Cloudflare Turnstile support is included in the form. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in the frontend and `TURNSTILE_SECRET_KEY` in the server environment only after creating a Turnstile site. Never commit the secret key.
