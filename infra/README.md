# NDMSTR AWS infrastructure

## Interest register and invitation dashboard

The public registration form now has two separate behaviours:

- A normal contact enquiry is emailed to `mekarans@yahoo.com` and `clintonemenari1@gmail.com` and is not added to a mailing list.
- A registration-interest submission is only saved when the visitor ticks the future-updates consent checkbox. Those records are stored in the protected DynamoDB interest table.

The `/admin` page uses a Cognito administrator account. It lists opted-in people, lets an administrator select recipients, uploads a private PDF letter to S3, and sends one SES email per selected recipient. Each invitation includes an unsubscribe link. The browser never receives AWS credentials.

The `template.yaml` includes the serverless table, private invitation bucket, Cognito user pool/client/group, and the example forms Lambda. The live Next.js route still needs the equivalent permissions on its Amplify SSR execution role. `amplify-admin-policy.json` is the least-privilege policy template for that role; replace its placeholders before attaching it.

Required Amplify environment variables are documented in the repository `.env.example`. The Cognito values must be present both as server variables and as `NEXT_PUBLIC_` variables for the browser sign-in screen.

After deploying the stack, create the first administrator and add the user to the group:

```bash
aws cognito-idp admin-create-user --user-pool-id <USER_POOL_ID> --username <ADMIN_EMAIL> --user-attributes Name=email,Value=<ADMIN_EMAIL> --desired-delivery-mediums EMAIL --region <REGION>
aws cognito-idp admin-add-user-to-group --user-pool-id <USER_POOL_ID> --username <ADMIN_EMAIL> --group-name ndmstr-admins --region <REGION>
```

The administrator should sign in through `/admin` and change the temporary password when Cognito requests it. Keep the unsubscribe secret and all SES/Turnstile server secrets out of Git.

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
- SES delivery monitoring uses the `ndmstr-delivery-events` configuration set. It reports bounces and complaints to the administrator notification topic, while SES's account suppression list prevents repeated delivery attempts to suppressed addresses. The live Amplify branch receives this value through `SES_CONFIGURATION_SET`.
