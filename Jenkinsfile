// ============================================================
//  ACLOGISTICS FRONTEND — CI/CD PIPELINE
//  Project : aclogistics-fe (Next.js)
//  Target  : AWS ECR
//  Branch  : develop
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
        always { cleanWs() }
        success {
            echo "Build #${BUILD_NUMBER} SUCCESS — ${env.FULL_IMAGE} pushed to ECR"
        }
        failure {
            echo "Build #${BUILD_NUMBER} FAILED"
        }
    }
}