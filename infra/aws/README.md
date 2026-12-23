# Deployment to AWS

The site runs on its own EC2 instance (`dorad-web`, `il-central-1`) as static
files behind nginx. `.github/workflows/site.yml` builds every pull request, and
on `main` it also deploys:

1. The build is packed into a GitHub release.
2. GitHub signs in to AWS through OIDC, with no stored keys.
3. The `fyi-deploy` document makes the server download the release, check its
   SHA-256, and switch `/var/www/dorad.fyi` (a link) to it.
4. If the site does not answer with the new release, the server goes back to the
   previous one. The workflow then checks the public site too.

The server keeps recent releases in `/var/www/dorad.fyi-releases`. To deploy
again by hand, run the **Site** workflow on `main`. To go back, revert the
commit, or re-run the deployment of an earlier workflow run.

## AWS setup

`deploy.yaml` holds the two roles and the document. Run it with an administrator
profile, the first time and after every change to the file:

```bash
aws cloudformation deploy --region il-central-1 --stack-name fyi-deploy \
  --template-file infra/aws/deploy.yaml --capabilities CAPABILITY_NAMED_IAM
```

The first time only, attach the instance profile:

```bash
aws ec2 associate-iam-instance-profile --region il-central-1 \
  --instance-id i-08117e8ef70db4ded --iam-instance-profile Name=dorad-web-instance
```

The TLS certificate renews through `certbot-renew.timer` on the server, which
must be enabled.
