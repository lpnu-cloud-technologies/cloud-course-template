# Cloud Technologies — Course Template

Предметна область: **Courses & Authors**  
40 балів = 2 домени × 2 лаби × 10 балів

```
domain1/   — AWS + Terraform
domain2/   — Kubernetes
```

---

## Workflow

```bash
# Починаєш кожну лабу з нової гілки
git checkout -b lab1
# ... пишеш код ...
git push origin lab1
# Відкриваєш Pull Request в main на GitHub
# Отримуєш автоматичний CI + фідбек від PR-Agent
# Здаєш захист → merge в main
```

---

## Domain 1 — AWS + Terraform

### Підготовка

```bash
# Встанови необхідні інструменти
brew install tfswitch awscli aws-vault
tfswitch  # встановить версію з .terraform-version

# Налаштуй AWS credentials
aws-vault add my-profile

# Bootstrap: створи S3 bucket для tfstate вручну
aws s3api create-bucket \
  --bucket ТВІЙ_BUCKET_NAME \
  --region eu-central-1 \
  --create-bucket-configuration LocationConstraint=eu-central-1

aws s3api put-bucket-versioning \
  --bucket ТВІЙ_BUCKET_NAME \
  --versioning-configuration Status=Enabled

# Заміни REPLACE_WITH_YOUR_TFSTATE_BUCKET в provider.tf
```

### Лаба 1 (10 балів): DynamoDB + Lambda + API Gateway

```bash
cd domain1/terraform
cp terraform.tfvars.example terraform.tfvars
# Заповни terraform.tfvars

aws-vault exec my-profile -- terraform init
aws-vault exec my-profile -- terraform plan
aws-vault exec my-profile -- terraform apply
```

**Що зробити:**
- [ ] `main.tf` — DynamoDB таблиці courses та authors (модуль `./modules/dynamodb`)
- [ ] `lambda.tf` — всі 10 Lambda функцій
- [ ] `iam.tf` — IAM roles та policies (least privilege)
- [ ] `cloudwatch.tf` — Log Groups для кожної Lambda
- [ ] `api.tf` — API Gateway з повним CRUD
- [ ] `domain1/lambdas/` — реалізувати всі функції з TODO

**Endpoint matrix:**

| Method | Path            |
|--------|-----------------|
| GET    | /authors        |
| GET    | /authors/{id}   |
| POST   | /authors        |
| PUT    | /authors/{id}   |
| DELETE | /authors/{id}   |
| GET    | /courses        |
| GET    | /courses/{id}   |
| POST   | /courses        |
| PUT    | /courses/{id}   |
| DELETE | /courses/{id}   |

### Лаба 2 (10 балів): S3 + CloudFront + CloudWatch + SNS

**Що зробити:**
- [ ] `frontend.tf` — S3 bucket + CloudFront distribution + OAC
- [ ] `cloudwatch.tf` — CloudWatch Metric Alarms (Lambda errors)
- [ ] `notifications.tf` — SNS topic + email subscription + billing alarm
- [ ] Оновити `domain2/frontend/src/api/serverUrl.js` на URL API Gateway
- [ ] Збілдити фронт: `cd domain2/frontend && npm install && npm run build`
- [ ] Завантажити `build/` на S3

---

## Domain 2 — Kubernetes

### Підготовка

```bash
# Встанови minikube
brew install minikube

# Запусти кластер
minikube start --driver=docker

# Увімкни ingress (потрібно для Лаби 4)
minikube addons enable ingress

# Налаштуй /etc/hosts (один раз)
echo "$(minikube ip) courses.local" | sudo tee -a /etc/hosts
```

### Лаба 3 (10 балів): PostgreSQL + Backend + Secrets

```bash
# Зроби локальний Docker образ доступним в minikube
eval $(minikube docker-env)
docker build -t courses-api:latest domain2/app/

# Створи secret.yaml з реальними credentials
cp domain2/k8s/secret.yaml.example domain2/k8s/secret.yaml
# Заповни base64 значення (echo -n "value" | base64)

# Застосуй маніфести
kubectl apply -f domain2/k8s/namespace.yaml
kubectl apply -f domain2/k8s/secret.yaml
kubectl apply -f domain2/k8s/postgres/
kubectl apply -f domain2/k8s/backend/

# Перевір
kubectl get pods -n courses
kubectl logs -n courses deployment/backend
```

**Що зробити:**
- [ ] `k8s/postgres/pvc.yaml` — PersistentVolumeClaim
- [ ] `k8s/postgres/statefulset.yaml` — PostgreSQL StatefulSet
- [ ] `k8s/postgres/service.yaml` — ClusterIP Service
- [ ] `k8s/backend/deployment.yaml` — Deployment (image: courses-api:latest)
- [ ] `k8s/backend/service.yaml` — ClusterIP Service
- [ ] `k8s/secret.yaml` — реальні credentials (не комітити!)

### Лаба 4 (10 балів): Frontend + Ingress

```bash
# Збілдити і запакувати фронт
eval $(minikube docker-env)
docker build -t courses-frontend:latest domain2/frontend/

# Застосуй маніфести
kubectl apply -f domain2/k8s/frontend/
kubectl apply -f domain2/k8s/ingress.yaml

# Відкрий в браузері
open http://courses.local
```

**Що зробити:**
- [ ] `k8s/frontend/deployment.yaml` — Deployment (image: courses-frontend:latest)
- [ ] `k8s/frontend/service.yaml` — ClusterIP Service
- [ ] `k8s/ingress.yaml` — Ingress з роутингом на frontend та backend

---

## Структура репозиторію

```
domain1/
  terraform/          # IaC для AWS
    modules/
      dynamodb/       # готовий модуль
    *.tf              # студент заповнює
  lambdas/            # Node.js Lambda функції
    get-all-authors/  # готово
    get-all-courses/  # готово
    *-author/         # TODO stub
    *-course/         # TODO stub

domain2/
  app/                # готовий Express API (не змінювати)
  frontend/           # готовий React (не змінювати)
  k8s/                # студент пише маніфести
    postgres/
    backend/
    frontend/
    namespace.yaml    # готово
    secret.yaml.example # готово
    ingress.yaml      # TODO stub
```
