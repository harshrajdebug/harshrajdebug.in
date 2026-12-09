# Harsh Raj

I work on Kubernetes control planes: controllers, schedulers, admission and policy engines, and the failure modes that only show up once a cluster is actually running.

Mostly Go, some Python. Fixes start from a reproduction, usually on envtest or kind, and come with a test that fails without them.

## Highlights

- 25 fixes [merged upstream](https://github.com/search?q=is%3Apr+author%3Aharshrajdebug+is%3Amerged&type=pullrequests) across open-source projects, 22 more in review
- Six merged fixes to [Kyverno](https://github.com/kyverno/kyverno/pulls?q=is%3Apr+author%3Aharshrajdebug+is%3Amerged), the Kubernetes policy engine
- Eight merged fixes to [PipeCD](https://github.com/pipe-cd/pipecd/pulls?q=is%3Apr+author%3Aharshrajdebug+is%3Amerged), the continuous delivery platform
- Fixed a controller crash loop in [Volcano](https://github.com/volcano-sh/volcano/pull/6057) set off by one config typo
- Fixed a gRPC connection leak in [KEDA](https://github.com/kedacore/keda/pull/8193), merged with tests
- Made [kgateway](https://github.com/kgateway-dev/kgateway/pull/14760) TLS work for backends without a DNS name

## Upstream

| Project | Area | Merged |
|---|---|---|
| Kyverno | Policy engine | 6 |
| PipeCD | Continuous delivery | 8 |
| KEDA | Event-driven autoscaling | 2 |
| Prowler | Cloud security checks | 2 |
| Volcano | Batch scheduling | 1 |
| Kubeflow | ML training on Kubernetes | 3 |
| kgateway | Gateway API and Envoy | 1 |
| Trivy checks | Misconfiguration checks | 1 |
| KubeEdge | Edge computing | 1 |

## Built

- [sigstore-guard](https://github.com/harshrajdebug/sigstore-guard): admits a pod only when its images carry a Sigstore signature from an accepted signer
- [aws-misconfig-scanner](https://github.com/harshrajdebug/aws-misconfig-scanner): read-only scanner with 32 checks mapped to CIS AWS Foundations and Security Hub
- [phishnet](https://github.com/harshrajdebug/phishnet): cross-modal attention model for explainable, real-time phishing detection

## Lately

The gap between what a control plane accepts and what it can actually run, and the places where a tool's offline answer disagrees with the cluster's.

## Connect

- GitHub: [@harshrajdebug](https://github.com/harshrajdebug)
- LinkedIn: [harsh2789](https://www.linkedin.com/in/harsh2789)
- Email: harshrajdebug (at) gmail.com
- Resume: [PDF](https://harshrajdebug.in/harsh-raj-resume.pdf)
