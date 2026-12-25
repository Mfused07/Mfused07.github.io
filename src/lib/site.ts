export const SITE = {
  name: 'Mubashir Yasin',
  handle: 'mfused07',
  role: 'DevOps engineer',
  location: 'Pakistan',
  email: 'mubashir1998@gmail.com',
  github: 'https://github.com/Mfused07',
  linkedin: 'https://linkedin.com/in/mubashir-yasin',
};

export const AREAS: { title: string; items: string[] }[] = [
  {
    title: 'Cloud on AWS',
    items: [
      'Build and run production infrastructure for a healthcare SaaS platform serving many client environments.',
      'Automate routine operations with Lambda, Step Functions and EventBridge.',
      'Provision the cloud side of new client go-lives.',
    ],
  },
  {
    title: 'Terraform',
    items: [
      'Built and maintain a shared library of reusable Terraform modules.',
      'Led version pinning and lockfile standards for repeatable builds.',
      'Bring hand-made resources under code without downtime.',
    ],
  },
  {
    title: 'Containers',
    items: [
      'Standard hosting on Amazon ECS and Fargate, so new services launch quickly and consistently.',
      'Helped move services from virtual machines to containers.',
      'Image workflows with Docker and Amazon ECR.',
    ],
  },
  {
    title: 'CI/CD',
    items: [
      'Deployment pipelines with AWS CodePipeline and CodeBuild, with tag-based releases and approvals.',
      'Pull request checks with GitHub Actions, including dependency scanning.',
      'Helped maintain and upgrade Jenkins.',
    ],
  },
  {
    title: 'Monitoring and alerts',
    items: [
      'Alerting with CloudWatch, Grafana and PagerDuty that reaches the right owner.',
      'Central logging on Elasticsearch and OpenSearch, moved from Logstash to Fluent Bit.',
      'Helped roll out Checkmk with automatic host registration.',
    ],
  },
  {
    title: 'Automation and AI',
    items: [
      'Built and maintain a Slack ChatOps platform for routine operations.',
      'Scheduled Python jobs for monitoring, cleanup and quota checks.',
      'An Amazon Bedrock agent that explains cloud cost anomalies in Slack.',
    ],
  },
  {
    title: 'Databases and backups',
    items: [
      'Automated restore and cleanup jobs that keep test and demo environments on fresh, scrubbed data.',
      'Helped manage Amazon RDS PostgreSQL, read replicas and backups.',
      'Self-service chat commands to back up and restore test databases.',
    ],
  },
  {
    title: 'Servers and cost',
    items: [
      'Automated OS patching for Linux servers with AWS Systems Manager.',
      'Machine images that keep fleets on current, supported software.',
      'Cost anomaly alerts, scheduled test environments and cleanup of unused resources.',
    ],
  },
  {
    title: 'Security and teamwork',
    items: [
      'Helped with ongoing cloud security posture work using AWS Security Hub.',
      'Code quality and dependency scanning with SonarQube and Dependency-Track.',
      'Runbooks, diagrams and hands-on help for developers shipping .NET and Node.js services.',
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

export const PROJECTS: { title: string; summary: string; language: string; repo: string }[] = [
  {
    title: 'AWS Terraform Modules',
    summary: 'Terraform modules for core AWS services.',
    language: 'HCL',
    repo: 'https://github.com/Mfused07/AWS-Terraform-Modules',
  },
  {
    title: 'Node.js CI/CD on AWS CodePipeline',
    summary: 'A sample Node.js app deployed through AWS CodePipeline.',
    language: 'Shell',
    repo: 'https://github.com/Mfused07/Node-App-ci-cd-aws-codepipelines',
  },
  {
    title: 'CI/CD with GitHub Actions',
    summary: 'Build and deploy workflows set up with GitHub Actions.',
    language: 'GitHub Actions',
    repo: 'https://github.com/Mfused07/github-actions-demov2',
  },
  {
    title: 'Octopus Deploy on AWS',
    summary: 'A sample Node.js app for testing CI/CD with Octopus Deploy on AWS.',
    language: 'JavaScript',
    repo: 'https://github.com/Mfused07/OctupusDeploy',
  },
  {
    title: 'Terminal profile',
    summary: 'My shell profile for macOS and Linux terminals.',
    language: 'Shell',
    repo: 'https://github.com/Mfused07/terminal-profile',
  },
];

export const CERTS = ['AWS Certified Solutions Architect – Associate', 'AWS Certified Cloud Practitioner'];
