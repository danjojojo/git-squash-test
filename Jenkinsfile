// ============================================================
//  ACLOGISTICS FRONTEND — CI/CD PIPELINE
//  Project : aclogistics-fe (Next.js)
//  Target  : AWS ECS (ecs-dev-clusters) via ECR
//  Branch  : develop
//  Trigger : GitHub webhook on push to develop
//
//  PIPELINE FLOW
//  ─────────────────────────────────────────────────────────
//  [1] Checkout     Pull source code from GitHub
//  [2] Prepare      Fetch secrets from SSM, generate build-args
//  [3] ECR Login    Authenticate Docker to AWS ECR
//  [4] Build Image  Build the Docker image
//  [5] Push to ECR  Push versioned + latest tags to ECR
//  [6] Deploy to ECS Register new Task Definition revision
//                    then trigger ECS rolling deployment
//  [7] Local Cleanup Remove local images + temp files
// ============================================================
pipeline {
    agent any
    environment {
        AWS_REGION     = 'ap-southeast-1'
        AWS_ACCOUNT_ID = '406821447154'
        ECR_REGISTRY   = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
        ECR_REPO       = 'aclogistics-web/dev'
        IMAGE_NAME     = 'aclogistics-web-dev'
        GIT_REPO       = 'git@github.com:make-tech/aclogistics-fe.git'
        GIT_BRANCH     = 'develop'
        ECS_CLUSTER    = 'ecs-dev-clusters'
        ECS_SERVICE    = 'web-dev-aclogistics-service'
        SITE_URL       = 'https://web-dev-aclogistics.make.technology'
    }
    stages {
        stage('Checkout') {
            steps {
                git branch: "${GIT_BRANCH}",
                    credentialsId: 'aclogistics-fe-github-deploy-key',
                    url: "${GIT_REPO}"
            }
        }
        stage('Prepare') {
            steps {
                script {
                    env.SHORT_SHA  = sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()
                    env.IMAGE_TAG  = "${env.BUILD_NUMBER}-${env.SHORT_SHA}"
                    env.FULL_IMAGE = "${ECR_REGISTRY}/${ECR_REPO}:${IMAGE_NAME}-${env.IMAGE_TAG}"
                    env.LATEST_TAG = "${ECR_REGISTRY}/${ECR_REPO}:${IMAGE_NAME}-latest"
                    echo "Building: ${env.FULL_IMAGE}"
                }
                writeFile file: 'fetch-ssm.py', text: """
import subprocess, json, sys
result = subprocess.run(
    ['aws', 'ssm', 'get-parameters-by-path',
     '--path', '/aclogistics-web/dev',
     '--with-decryption',
     '--recursive',
     '--region', 'ap-southeast-1',
     '--query', 'Parameters[*].[Name,Value]',
     '--output', 'json'],
    capture_output=True, text=True
)
print('Return code:', result.returncode)
if result.stderr:
    print('STDERR:', result.stderr)
if result.returncode != 0:
    print('ERROR: AWS CLI failed')
    sys.exit(1)
stdout = result.stdout.strip()
if not stdout:
    print('ERROR: Empty response from SSM')
    sys.exit(1)
params = json.loads(stdout)
lines = []
for name, value in params:
    key = name.split('/')[-1]
    lines.append(key + '=' + value.replace('\\n', '\\\\n'))
with open('.build-args.env', 'w') as f:
    f.write('\\n'.join(lines))
print('Fetched ' + str(len(lines)) + ' parameters from SSM')
"""
                sh 'python3 fetch-ssm.py'
            }
        }
        stage('ECR Login') {
            steps {
                sh """
                    aws ecr get-login-password --region ${AWS_REGION} | \
                    docker login --username AWS --password-stdin ${ECR_REGISTRY}
                """
            }
        }
        stage('Build Image') {
            steps {
                sh """
                    docker build \
                        --pull \
                        --provenance=false \
                        \$(awk -F= '{printf "--build-arg %s=%s ", \$1, substr(\$0, index(\$0,"=")+1)}' .build-args.env) \
                        --tag ${IMAGE_NAME}:${env.IMAGE_TAG} \
                        .
                """
            }
        }
        stage('Push to ECR') {
            steps {
                sh """
                    docker tag  ${IMAGE_NAME}:${env.IMAGE_TAG} ${env.FULL_IMAGE}
                    docker push ${env.FULL_IMAGE}
                    docker tag  ${IMAGE_NAME}:${env.IMAGE_TAG} ${env.LATEST_TAG}
                    docker push ${env.LATEST_TAG}
                """
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 6 — DEPLOY TO ECS
        // ══════════════════════════════════════════════════
        stage('Deploy to ECS') {
            when {
                expression {
                    def count = sh(
                        script: """
                            aws ecs describe-services \
                                --cluster ${ECS_CLUSTER} \
                                --services ${ECS_SERVICE} \
                                --region ${AWS_REGION} \
                                --query 'length(services[?status==`ACTIVE`])' \
                                --output text 2>/dev/null || echo 0
                        """,
                        returnStdout: true
                    ).trim()
                    if (count == '1') { echo "ECS service found — deploying."; return true }
                    else { echo "ECS service not found — skipping deploy."; return false }
                }
            }
            steps {
                sh """
                    TASK_DEF=\$(aws ecs describe-services \
                        --cluster ${ECS_CLUSTER} \
                        --services ${ECS_SERVICE} \
                        --region ${AWS_REGION} \
                        --query 'services[0].taskDefinition' \
                        --output text)
                    echo "Current task definition: \$TASK_DEF"

                    aws ecs describe-task-definition \
                        --task-definition \$TASK_DEF \
                        --region ${AWS_REGION} \
                        --query 'taskDefinition' \
                        --output json | \
                        jq --arg IMAGE "${env.FULL_IMAGE}" 'del(.taskDefinitionArn,.revision,.status,.requiresAttributes,.compatibilities,.registeredAt,.registeredBy) | .containerDefinitions[0].image = \$IMAGE' \
                        > /tmp/new-task-def.json
                    echo "New task definition JSON prepared."

                    NEW_TASK_DEF=\$(aws ecs register-task-definition \
                        --region ${AWS_REGION} \
                        --cli-input-json file:///tmp/new-task-def.json \
                        --query 'taskDefinition.taskDefinitionArn' \
                        --output text)
                    echo "New task definition: \$NEW_TASK_DEF"

                    aws ecs update-service \
                        --cluster ${ECS_CLUSTER} \
                        --service ${ECS_SERVICE} \
                        --task-definition \$NEW_TASK_DEF \
                        --force-new-deployment \
                        --region ${AWS_REGION}

                    rm -f /tmp/new-task-def.json
                """
                echo "Deployed: ${env.FULL_IMAGE} to ${ECS_SERVICE}"
                script { env.DEPLOYED = 'true' }
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 7 — LOCAL CLEANUP
        // ══════════════════════════════════════════════════
        stage('Local Cleanup') {
            steps {
                sh """
                    docker rmi ${IMAGE_NAME}:${env.IMAGE_TAG} || true
                    docker rmi ${env.FULL_IMAGE}               || true
                    docker rmi ${env.LATEST_TAG}               || true
                    rm -f .build-args.env fetch-ssm.py
                """
            }
        }
    }
    post {
        always {
            sh 'docker system prune -f || true'
            cleanWs()
        }
        success {
            echo "Build #${BUILD_NUMBER} SUCCESS — ${env.FULL_IMAGE} deployed to ${ECS_SERVICE}"
        }
        failure {
            echo "Build #${BUILD_NUMBER} FAILED — ${ECS_SERVICE} unaffected"
        }
    }
}