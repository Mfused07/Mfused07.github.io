export const SITE = {
  name: 'Mubashir Yasin',
  handle: 'mfused07',
  role: 'SRE / DevOps engineer',
  location: 'Pakistan (UTC+5), remote',
  email: 'mubashir1998@gmail.com',
  github: 'https://github.com/Mfused07',
  linkedin: 'https://www.linkedin.com/in/mfused07/',
  medium: 'https://medium.com/@mubashir1998',
  resume: '/Mubashir_Yasin_Resume.pdf',
  employer: 'Eon OneByte',
};

export const STATS: [string, string][] = [
  ['4+ yrs', 'production healthcare SaaS'],
  ['60+', 'client environments'],
  ['1,000+', 'merged pull requests'],
  ['80+', 'repositories'],
];

export const CASES: {
  title: string;
  problem: string;
  built: string[];
  impact: string;
  metrics: [string, string][];
  stack: string[];
}[] = [
  {
    title: 'Keeping production PostgreSQL healthy under load',
    problem: 'Client-facing slowdowns traced back to the database, and test environments needed real-shaped data without exposing anything sensitive.',
    built: [
      'Diagnosed slow queries, locks and IOPS limits by correlating slowdowns with past queries in Performance Insights, then shipped fixes and upgrades.',
      'Designed RDS resilience for go-live clients: Multi-AZ, cross-region read replicas, automated snapshots and cross-account backup and restore.',
      'Automated scrubbed, de-identified restores for test and demo environments, on a schedule and on demand from Slack.',
    ],
    impact: 'Restores run every day instead of only in emergencies, alongside Multi-AZ Redis and SQS operations.',
    metrics: [['Daily', 'scrubbed restores'], ['On demand', 'from Slack']],
    stack: ['RDS PostgreSQL', 'Performance Insights', 'Redis', 'SQS', 'Python'],
  },
  {
    title: 'Observability that pages the right person',
    problem: 'Alerts were noisy and duplicated, and log indices grew without retention.',
    built: [
      'Built observability on Amazon Managed Prometheus and Grafana across Linux and Windows, with exporters, node dashboards and alert rules.',
      'Owner-routed alerting through CloudWatch, Grafana and PagerDuty, with AI agents doing first-pass triage for on-call.',
      'Removed duplicate and noisy alerts and rewrote the rest to be actionable.',
      'Moved the server fleet from Logstash to Fluent Bit, and added retention and archiving to OpenSearch.',
    ],
    impact: 'Fewer, clearer pages that reach an owner, and log storage that cleans up after itself.',
    metrics: [['Fleet-wide', 'Logstash → Fluent Bit']],
    stack: ['Prometheus', 'Grafana', 'CloudWatch', 'PagerDuty', 'Fluent Bit', 'OpenSearch'],
  },
  {
    title: 'AI agent that explains cloud cost anomalies',
    problem: 'Cost anomaly alerts said that spend had jumped, but not why, so every alert meant a manual investigation.',
    built: [
      'An Amazon Bedrock agent, on a reusable agent framework, that replies to every cost alert in Slack with cause, impact and next action.',
      'Read-only AWS access, plus a guardrail that rejects any number no tool actually returned.',
    ],
    impact: 'In testing it traced a real anomaly to its root cause on its own, with no manual investigation.',
    metrics: [['Every', 'cost alert explained']],
    stack: ['Amazon Bedrock', 'Python', 'AWS Cost Anomaly Detection', 'Slack'],
  },
  {
    title: 'Slack ChatOps platform for day-to-day operations',
    problem: 'Routine operations (deploys, restarts, database restores, multi-site jobs) needed an engineer with console access every time.',
    built: [
      'A Slack bot on AWS Lambda with role-based commands for deploys, start/stop, and multi-site job runs.',
      'Self-service, time-limited database access and on-demand restores from de-identified backups.',
      'Scheduled monitoring jobs that post actionable alerts back into Slack.',
    ],
    impact: "Grew into the team's ChatOps platform for routine operations.",
    metrics: [['400+', 'merged PRs']],
    stack: ['Python', 'AWS Lambda', 'Step Functions', 'Slack API', 'PagerDuty'],
  },
  {
    title: 'Shared Terraform modules and a standard container platform',
    problem: 'Each new service needed its own hand-rolled infrastructure, which made launches slow and inconsistent.',
    built: [
      'A shared module library for ECS services, Lambda, RDS, EventBridge Scheduler, CodePipeline and networking.',
      'A standard ECS Fargate base (load balancer, image registry, IAM, config, alarms) that new services plug into.',
      'Immutable, scanned container images and tag-based release pipelines.',
    ],
    impact: 'New services launch on a paved road instead of bespoke infrastructure.',
    metrics: [['190+', 'module PRs'], ['10+', 'services launched']],
    stack: ['Terraform', 'Amazon ECS', 'Fargate', 'ECR', 'CodePipeline'],
  },
  {
    title: 'Live network brought under code, with no downtime',
    problem: 'Core routing for many sites had been built by hand, so changes were slow, manual and hard to review.',
    built: [
      'Imported the live, hand-built routing into Terraform without an outage.',
      'Collapsed per-site static routes into one managed list, so a new site is a one-line change.',
      'Rolled out in reviewed phases, with every plan checked before apply.',
    ],
    impact: 'The network is now reviewed and changed like any other code.',
    metrics: [['0', 'downtime'], ['1', 'managed route list']],
    stack: ['Terraform', 'AWS Transit Gateway', 'VPC', 'VPC Flow Logs'],
  },
  {
    title: 'Reproducible Terraform across every stack',
    problem: 'Infrastructure builds depended on whatever Terraform and provider versions happened to be installed, so the same code could plan differently on different machines.',
    built: [
      'Pinned Terraform CLI and provider versions and committed lockfiles in every stack.',
      'Declared providers that were only used implicitly, so nothing resolved silently.',
      'Checked every plan to prove the change was a no-op; flagged existing drift instead of applying it.',
    ],
    impact: 'Dozens of stacks moved to one standard with zero unplanned infrastructure changes.',
    metrics: [['0', 'unplanned changes']],
    stack: ['Terraform', 'AWS provider', 'GitHub'],
  },
];

export const TIMELINE: { year: string; title: string; items: string[] }[] = [
  {
    year: '2026',
    title: '',
    items: [
      'Brought the live multi-site network under Terraform with zero downtime.',
      'Standardised Terraform versions and lockfiles across every stack.',
      'Built AI agents on Amazon Bedrock for operations.',
      'Launched new workflow and data services on ECS.',
    ],
  },
  {
    year: '2025',
    title: '',
    items: [
      'Scaled the ChatOps platform: self-service access, restores and multi-site jobs.',
      'Automated database scrubbing and scheduled restores for test environments.',
      'Moved the fleet from Logstash to Fluent Bit; moved releases to tag-based pipelines.',
    ],
  },
  {
    year: '2024',
    title: '',
    items: [
      'Grew the shared Terraform module library and the ECS service platform.',
      'Built owner-routed alerting and automated machine image updates.',
    ],
  },
  {
    year: 'Jul 2023',
    title: 'Promoted to DevOps Engineer',
    items: [
      'Rolled out Checkmk monitoring, Jenkins on ECS and automated monthly patching.',
      'Built site-to-site VPN connectivity and tunnel alarms for client sites.',
    ],
  },
  {
    year: 'Aug 2022',
    title: 'Joined as Associate DevOps Engineer',
    items: ['Built production and testing dashboard environments for client go-lives.'],
  },
];

export const TOOLS: { tier: string; items: string[] }[] = [
  {
    tier: 'aws',
    items: ['ECS', 'Fargate', 'ECR', 'EC2', 'Auto Scaling', 'RDS', 'S3', 'Lambda', 'SQS', 'SNS', 'Step Functions', 'EventBridge', 'CloudWatch', 'CloudTrail', 'IAM', 'VPC', 'Transit Gateway', 'Route 53', 'Systems Manager', 'Secrets Manager', 'Security Hub', 'Bedrock'],
  },
  { tier: 'data', items: ['PostgreSQL (Multi-AZ, read replicas)', 'Redis', 'OpenSearch'] },
  { tier: 'iac', items: ['Terraform', 'AWS CDK', 'Checkov', 'tfsec'] },
  { tier: 'ci/cd', items: ['CodePipeline', 'CodeBuild', 'CodeDeploy', 'GitHub Actions', 'Jenkins', 'Docker', 'OIDC to AWS'] },
  { tier: 'observe', items: ['CloudWatch', 'Prometheus', 'Grafana', 'OpenTelemetry', 'Datadog', 'Checkmk', 'Fluent Bit', 'PagerDuty'] },
  { tier: 'code', items: ['Python', 'Go', 'Bash', 'PowerShell', 'Node.js / .NET (production support)'] },
  { tier: 'familiar', items: ['EKS', 'Argo CD', 'Azure', 'GCP'] },
];

export const PROJECT = {
  name: 'AccessPeek',
  url: 'https://www.accesspeek.com/',
  tagline: 'European Accessibility Act compliance scanner for online stores. Built and run solo.',
  summary: 'New EU accessibility rules now apply to many online stores. AccessPeek runs an automated check on a page, finds the common machine-detectable accessibility issues, and shows which ones deserve attention first. It adds paid remediation reports, accounts and ongoing monitoring.',
  highlights: ['Automated page scans', 'Prioritised findings', 'Paid remediation reports', 'Accounts and monitoring', 'Cost controls on scanning'],
  stack: ['Next.js', 'TypeScript', 'Supabase', 'Vercel', 'Headless browser scanning'],
};

export const BUILT_TOOLS = [
  {
    name: 'tf-iam-diff',
    url: 'https://github.com/Mfused07/tf-iam-diff',
    version: 'v0.2.0',
    release: 'https://github.com/Mfused07/tf-iam-diff/releases/tag/v0.2.0',
    tagline: 'Open-source Go CLI that answers the IAM question every Terraform PR raises: what can this change do after merge that it could not before?',
    summary: 'Plan commenters show resource diffs and policy linters check static files, but neither shows the permissions a change actually grants. tf-iam-diff reads the Terraform plan, semantically diffs every identity, trust and resource policy per principal, expands wildcards against the full AWS action catalog, and flags privilege escalation, cross-account trust and public exposure as a sticky PR comment or SARIF.',
    highlights: ['Semantic before/after policy diff', '24,000+ AWS actions for wildcard expansion', '25 privilege-escalation paths', 'Sticky PR comment and SARIF', 'Secret redaction enforced by tests'],
    stack: ['Go', 'Terraform plan JSON', 'AWS Service Authorization Reference', 'GitHub Actions', 'GoReleaser'],
  },
  {
    name: 'tf-pin-check',
    url: 'https://github.com/Mfused07/tf-pin-check',
    version: 'v0.1.0',
    release: 'https://github.com/Mfused07/tf-pin-check/releases/tag/v0.1.0',
    tagline: 'Open-source Go CLI and GitHub Action that fails a PR when Terraform versions, providers or modules are not pinned.',
    summary: 'Loose constraints like a provider with no version or a git module with no ref let new upstream releases slip into infrastructure unreviewed. tf-pin-check scans Terraform code and lockfiles statically, flags each unpinned spot with a rule ID, and blocks the merge until it is fixed.',
    highlights: ['14 rules', 'Text, JSON and SARIF output', 'GitHub Action and pre-commit hook', 'Release binaries with build provenance', 'SHA-pinned CI'],
    stack: ['Go', 'HCL parser', 'GitHub Actions', 'GoReleaser', 'SARIF / code scanning'],
  },
];

export const OSS: { repo: string; title: string; url: string; kind: string }[] = [
  {
    repo: 'hashicorp/terraform-provider-aws',
    title: 'aws_grafana_workspace: add ip_address_type for dual-stack workspaces',
    url: 'https://github.com/hashicorp/terraform-provider-aws/pull/52041',
    kind: 'Feature · acceptance tested',
  },
  {
    repo: 'kubernetes-sigs/external-dns',
    title: 'Pod source: support set-identifier and Route 53 routing-policy annotations',
    url: 'https://github.com/kubernetes-sigs/external-dns/pull/7097',
    kind: 'Feature',
  },
  {
    repo: 'terraform-aws-modules/terraform-aws-elasticache',
    title: 'Support write-only auth_token so the Redis password never lands in state',
    url: 'https://github.com/terraform-aws-modules/terraform-aws-elasticache/pull/84',
    kind: 'Feature',
  },
  {
    repo: 'terraform-aws-modules/terraform-aws-alb',
    title: 'Document post-quantum TLS security policies for listeners',
    url: 'https://github.com/terraform-aws-modules/terraform-aws-alb/pull/445',
    kind: 'Docs',
  },
  {
    repo: 'hashicorp/terraform-provider-aws',
    title: 'aws_bedrockagentcore_gateway: document required JWT authorizer fields',
    url: 'https://github.com/hashicorp/terraform-provider-aws/pull/52035',
    kind: 'Docs',
  },
];

export const WRITING = [
  {
    title: 'What can this Terraform PR do after merge? Building an IAM permission diff',
    url: 'https://medium.com/@mubashir1998/every-terraform-pr-that-touches-iam-leaves-the-reviewer-with-the-same-question-b927f6f71a98',
    date: 'Dec 2026',
    tags: ['Terraform', 'IAM', 'Go'],
  },
  {
    title: 'Private ECS Fargate service-to-service communication via Service Connect Envoy sidecars',
    url: 'https://medium.com/@mubashir1998/connecting-ecs-fargate-services-privately-using-aws-service-connect-d0625dbeb134',
    date: 'Jan 2026',
    tags: ['ECS', 'Service Connect', 'Envoy'],
  },
  {
    title: 'Deploying a Node.js application on Kubernetes locally with Minikube',
    url: 'https://medium.com/@mubashir1998/deploying-a-node-js-application-on-kubernetes-locally-with-minikube-51590108ed9b',
    date: 'Sep 2024',
    tags: ['Kubernetes', 'Minikube'],
  },
  {
    title: 'Running commands on multiple Linux servers with SSH',
    url: 'https://medium.com/@mubashir1998/simplify-server-management-running-commands-on-multiple-linux-servers-with-ssh-7f2e93e81f84',
    date: 'Mar 2024',
    tags: ['Linux', 'SSH', 'Automation'],
  },
];

export const PUBLICATION = {
  title: 'Voting Neural Network (VNN) for Endoscopic Image Segmentation',
  venue: 'IEEE, ICETST 2022',
  url: 'https://ieeexplore.ieee.org/document/9922943/',
};

export const IN_PROGRESS = ['Kubernetes certification (in progress)'];

export const CERT = {
  name: 'AWS Certified DevOps Engineer – Professional',
  url: 'https://www.credly.com/badges/2d5688e1-7d15-4875-85cd-b52bcc95b583',
  image: '/images/aws-devops-pro.png',
};

export const CERT_SAA = {
  name: 'AWS Certified Solutions Architect – Associate',
  url: 'https://www.credly.com/badges/e700edc6-19d4-49be-88b9-edd9460bcdb4/public_url',
  image: '/images/aws-saa.png',
};

export const EDUCATION = {
  degree: 'BS Computer Science',
  school: 'FAST-NUCES',
  year: '2022',
  notes: ['Bronze Award (3rd place), Final Year Project: medical image segmentation with UNet, Double U-Net and ResUNet++'],
  fyp: 'https://github.com/Mfused07/Polyp-Segmentation-using-Majority-Voiting-FYP',
};
