export const SITE = {
  name: 'Mubashir Yasin',
  handle: 'mfused07',
  role: 'DevOps engineer',
  location: 'Pakistan',
  email: 'mubashir1998@gmail.com',
  github: 'https://github.com/Mfused07',
  linkedin: 'https://www.linkedin.com/in/mfused07/',
};

export const STATS: [string, string][] = [
  ['1,000+', 'merged pull requests'],
  ['80+', 'repositories'],
  ['900+', 'tickets delivered'],
  ['40+', 'Terraform stacks'],
];

export const CASES: {
  title: string;
  problem: string;
  built: string[];
  impact: string;
  stack: string[];
}[] = [
  {
    title: 'Reproducible Terraform across the whole estate',
    problem: 'Infrastructure builds depended on whatever Terraform and provider versions happened to be installed, so the same code could plan differently on different machines.',
    built: [
      'Pinned Terraform CLI and provider versions and committed lockfiles in every stack.',
      'Declared providers that were only used implicitly, so nothing resolved silently.',
      'Checked every plan to prove the change was a no-op; flagged existing drift instead of applying it.',
    ],
    impact: '20 repositories and 40+ stacks moved to one standard in 22 PRs, with zero unplanned infrastructure changes.',
    stack: ['Terraform', 'AWS provider', 'GitHub'],
  },
  {
    title: 'Live network brought under code, with no downtime',
    problem: 'Core routing for many sites had been built by hand, so changes were slow, manual and hard to review.',
    built: [
      'Imported the live, hand-built routing into Terraform without an outage.',
      'Replaced per-site static routes with one managed list, so a new site is a one-line change.',
      'Rolled out in reviewed phases, with every plan checked before apply.',
    ],
    impact: '14 static routes collapsed into 1, and the network is now reviewed like any other code change.',
    stack: ['Terraform', 'AWS Transit Gateway', 'VPC', 'VPC Flow Logs'],
  },
  {
    title: 'Slack ChatOps platform for day-to-day operations',
    problem: 'Routine operations (deploys, restarts, database restores, multi-site jobs) needed an engineer with console access every time.',
    built: [
      'A Slack bot on AWS Lambda with role-based commands for deploys, start/stop, and multi-site job runs.',
      'Self-service, time-limited database access and on-demand restores from de-identified backups.',
      'Scheduled monitoring jobs that post actionable alerts back into Slack.',
    ],
    impact: 'Grew over 400+ merged PRs into the team\'s ChatOps platform for routine operations.',
    stack: ['Python', 'AWS Lambda', 'Step Functions', 'Slack API', 'PagerDuty'],
  },
  {
    title: 'AI agent that explains cloud cost anomalies',
    problem: 'Cost anomaly alerts said that spend had jumped, but not why, so every alert meant a manual investigation.',
    built: [
      'An Amazon Bedrock agent, on a reusable agent framework, that replies to every cost alert in Slack with cause, impact and next action.',
      'Read-only AWS access, plus a guardrail that rejects any number no tool actually returned.',
    ],
    impact: 'In testing it traced a real anomaly to ~60 GB of file-storage data moved within 6 hours, with no manual investigation.',
    stack: ['Amazon Bedrock', 'Python', 'AWS Cost Anomaly Detection', 'Slack'],
  },
  {
    title: 'Shared Terraform modules and a standard container platform',
    problem: 'Each new service needed its own hand-rolled infrastructure, which made launches slow and inconsistent.',
    built: [
      'A shared module library for ECS services, Lambda, RDS, EventBridge Scheduler, CodePipeline and networking.',
      'A standard ECS Fargate base (load balancer, image registry, IAM, config, alarms) that new services plug into.',
      'Immutable, scanned container images and tag-based release pipelines.',
    ],
    impact: '190+ merged module PRs; 10+ new services launched on the platform.',
    stack: ['Terraform', 'Amazon ECS', 'Fargate', 'ECR', 'CodePipeline'],
  },
  {
    title: 'Observability that pages the right person',
    problem: 'Alerts were noisy and duplicated, and log indices grew without retention.',
    built: [
      'Owner-routed alerting through CloudWatch, Grafana, PagerDuty and threaded Slack alerts.',
      'Removed duplicate and noisy alerts and rewrote the rest to be actionable.',
      'Moved the server fleet from Logstash to Fluent Bit, and added retention and archiving to OpenSearch.',
    ],
    impact: 'Fewer, clearer pages, and log storage that cleans up after itself.',
    stack: ['CloudWatch', 'Grafana', 'PagerDuty', 'Fluent Bit', 'OpenSearch'],
  },
];

export const TIMELINE: { year: string; prs: string; items: string[] }[] = [
  {
    year: '2026',
    prs: '480+ PRs',
    items: [
      'Brought the live multi-site network under Terraform with zero downtime.',
      'Standardised Terraform versions and lockfiles across 20 repositories.',
      'Built AI agents on Amazon Bedrock for operations.',
      'Launched new workflow and data services on ECS.',
    ],
  },
  {
    year: '2025',
    prs: '320+ PRs',
    items: [
      'Scaled the ChatOps platform: self-service access, restores and multi-site jobs.',
      'Automated database scrubbing and scheduled restores for test environments.',
      'Moved the fleet from Logstash to Fluent Bit; moved releases to tag-based pipelines.',
    ],
  },
  {
    year: '2024',
    prs: '160+ PRs',
    items: [
      'Grew the shared Terraform module library and the ECS service platform.',
      'Built owner-routed alerting and automated machine image updates.',
    ],
  },
  {
    year: '2023',
    prs: '35+ PRs',
    items: [
      'Rolled out Checkmk monitoring, Jenkins on ECS and automated monthly patching.',
      'Built site-to-site VPN connectivity and tunnel alarms for client sites.',
    ],
  },
];

export const TOOLS: { tier: string; items: string[] }[] = [
  {
    tier: 'daily',
    items: ['AWS', 'Terraform', 'ECS / Fargate', 'Lambda', 'Python', 'GitHub', 'Linux', 'Slack ChatOps'],
  },
  {
    tier: 'regular',
    items: [
      'EC2', 'RDS PostgreSQL', 'CloudWatch', 'CodePipeline / CodeBuild', 'SQS', 'S3', 'IAM',
      'Systems Manager', 'Step Functions', 'EventBridge', 'VPC / VPN / Transit Gateway', 'Route 53',
      'Docker / ECR', 'Jenkins', 'Elasticsearch / OpenSearch', 'Checkmk', 'Security Hub', 'Bash', 'Jira',
    ],
  },
  {
    tier: 'some',
    items: [
      'Bedrock / AgentCore', 'GitHub Actions', 'Grafana', 'PagerDuty', 'Redis', 'Fluent Bit',
      'SonarQube', 'Dependency-Track', 'GuardDuty', 'CloudFront', 'NGINX', '.NET / Node.js runtimes',
    ],
  },
];

export const CERTS = ['AWS Certified Solutions Architect – Associate', 'AWS Certified Cloud Practitioner'];
