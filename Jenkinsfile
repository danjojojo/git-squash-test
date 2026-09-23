// ============================================================
//  ACLOGISTICS FRONTEND — CI/CD PIPELINE
//  Project : aclogistics-fe (Next.js)
//  Target  : AWS ECS (ecs-dev-clusters) via ECR
//  Envs    : develop | staging | uat — selected by the ENVIRONMENT
//            job parameter and resolved from the ENVIRONMENTS
//            registry below. One Jenkins job per environment.
//  Trigger : GitHub webhook on push to that environment's branch
//
//  PIPELINE FLOW                                   SLACK
//  ─────────────────────────────────────────────────────────
//  [1] Checkout      Pull source from GitHub        1. Build Started
//  [2] Prepare       Fetch secrets from SSM
//  [3] ECR Login     Authenticate Docker to ECR
//  [4] Build Image   Build the Docker image            (silent)
//  [5] Trivy Scan    CVE scan + Jira ticket sync    2. Scan Result
//  [5b] Security Gate  CRITICAL only — ask a human   Approval / Stopped
//  [6] Image Report  Announce build metrics         3. Image Built
//  [7] Push to ECR   Push versioned + latest tags   4. Pushed to ECR
//  [8] Deploy to ECS Register new TD + rollout      5. Deploy Result
//  [9] Local Cleanup Remove local images + temp
//
//  NOTE: `trivy image` requires the image to exist, so Build must
//  physically precede Scan. Stage 4 therefore captures its metrics
//  silently and Stage 6 announces them — putting the scan result
//  ahead of the build card in the Slack feed.
// ============================================================
// ============================================================
//  ENVIRONMENT REGISTRY
//
//  One entry per deployable environment. Everything that differs
//  between develop / staging / uat lives here and nowhere else.
//
//  Adding a new environment = add an entry below + create a Jenkins
//  job pinned to that ENVIRONMENT value. No stage logic changes.
//
//  Each Jenkins job pins exactly one ENVIRONMENT. The Checkout stage
//  asserts the checked-out branch matches `branch` below, so a job
//  can never build one environment's code into another's image.
// ============================================================
def ENVIRONMENTS = [
    develop: [
        branch:         'develop',
        envLabel:       'Development',
        ecrRepo:        'aclogistics-web/dev',
        imageName:      'aclogistics-web-dev',
        ecsService:     'web-dev-aclogistics-service',
        siteUrl:        'https://web-dev-aclogistics.make.technology',
        ssmPath:        '/aclogistics-web/dev',
        taskDefFile:    '/tmp/new-task-def-web-dev.json',
        slackChannel:   'C0BL226P65V',
        // Kept as the original un-suffixed label on purpose: the Trivy
        // script finds its ticket by label, so renaming this would
        // orphan the existing open DEVOPS ticket and open a duplicate.
        jiraLabel:      'trivy-aclogistics-web',
        gateOnCritical: 'off',
        gateOnHigh:     'off',
    ],
    staging: [
        branch:         'staging',
        envLabel:       'Staging',
        ecrRepo:        'aclogistics-web/staging',
        imageName:      'aclogistics-web-staging',
        ecsService:     'web-staging-aclogistics-service',
        siteUrl:        'https://web-staging-aclogistics.make.technology',
        ssmPath:        '/aclogistics-web/staging',
        taskDefFile:    '/tmp/new-task-def-web-staging.json',
        slackChannel:   'C0BL226P65V',
        jiraLabel:      'trivy-aclogistics-web-staging',
        gateOnCritical: 'off',
        gateOnHigh:     'off',
    ],
    uat: [
        branch:         'uat',
        envLabel:       'UAT',
        ecrRepo:        'aclogistics-web/uat',
        imageName:      'aclogistics-web-uat',
        ecsService:     'web-uat-aclogistics-service',
        siteUrl:        'https://web-uat-aclogistics.make.technology',
        ssmPath:        '/aclogistics-web/uat',
        taskDefFile:    '/tmp/new-task-def-web-uat.json',
        slackChannel:   'C0BL226P65V',
        jiraLabel:      'trivy-aclogistics-web-uat',
        gateOnCritical: 'on',
        gateOnHigh:     'off',
    ],
]

pipeline {
    agent any
    options {
        // Two builds of this job must never overlap. Both write, read and then
        // `rm -f` the SAME /tmp/new-task-def-*.json: build A's rm can land
        // between build B's write and read, so a race registers the wrong image
        // or dies on a missing file. Concurrent runs would also race each other
        // to update-service on one ECS service, and each triggers its own QA
        // build downstream.
        disableConcurrentBuilds()
    }
    parameters {
        choice(
            name: 'ENVIRONMENT',
            choices: ['develop', 'staging', 'uat'],
            description: 'Which environment this job deploys. Each Jenkins job pins one value.'
        )
    }
    environment {
        // ─── AWS (shared across all environments) ──────
        AWS_REGION     = 'ap-southeast-1'
        AWS_ACCOUNT_ID = '406821447154'
        ECR_REGISTRY   = "${AWS_ACCOUNT_ID}.dkr.ecr.${AWS_REGION}.amazonaws.com"
        GIT_REPO       = 'git@github.com:make-tech/aclogistics-fe.git'
        ECS_CLUSTER    = 'ecs-dev-clusters'
        // ─── Per-environment (resolved from the registry above) ──
        ENV_KEY        = "${params.ENVIRONMENT}"
        GIT_BRANCH     = "${ENVIRONMENTS[params.ENVIRONMENT].branch}"
        ENV_LABEL      = "${ENVIRONMENTS[params.ENVIRONMENT].envLabel}"
        ECR_REPO       = "${ENVIRONMENTS[params.ENVIRONMENT].ecrRepo}"
        IMAGE_NAME     = "${ENVIRONMENTS[params.ENVIRONMENT].imageName}"
        ECS_SERVICE    = "${ENVIRONMENTS[params.ENVIRONMENT].ecsService}"
        SITE_URL       = "${ENVIRONMENTS[params.ENVIRONMENT].siteUrl}"
        SSM_PATH       = "${ENVIRONMENTS[params.ENVIRONMENT].ssmPath}"
        TASK_DEF_FILE  = "${ENVIRONMENTS[params.ENVIRONMENT].taskDefFile}"
        // ─── Slack ─────────────────────────────────────
        SLACK_CHANNEL  = "${ENVIRONMENTS[params.ENVIRONMENT].slackChannel}"
        // Shared across all projects using the "Jenkins CI" Slack app.
        // Only the channel above is project-specific.
        SLACK_CRED     = 'slack-jenkins-ci-token'
        // ─── Jira ──────────────────────────────────────
        JIRA_BASE_URL  = 'https://make-tech.atlassian.net'
        JIRA_EMAIL     = 'dexter.chavez@make.technology'
        JIRA_PROJECT   = 'DEVOPS'
        // Per environment: a shared label would let a staging scan find,
        // overwrite and even auto-close develop's open security ticket.
        JIRA_LABEL     = "${ENVIRONMENTS[params.ENVIRONMENT].jiraLabel}"
        // ─── Security gate ─────────────────────────────
        //  ⬇ EDIT THESE TWO ⬇
        //  Controls whether a Trivy finding of that severity
        //  PAUSES the build for manual approval.
        //
        //    'on'  → that severity pauses the build
        //    'off' → that severity is reported only (Slack + Jira)
        //
        //  Both 'off' = Trivy is purely advisory. This is the
        //  current agreement with the dev team for develop, and
        //  currently also for staging.
        //
        //  They are independent — e.g. CRITICAL 'on' + HIGH 'off'
        //  pauses only on CRITICAL findings.
        //
        //  Set per environment in the ENVIRONMENTS registry at the
        //  top of this file, not here.
        GATE_ON_CRITICAL = "${ENVIRONMENTS[params.ENVIRONMENT].gateOnCritical}"
        GATE_ON_HIGH     = "${ENVIRONMENTS[params.ENVIRONMENT].gateOnHigh}"
        // How long the approval prompt waits before auto-aborting.
        // Only used when at least one gate above is 'on'.
        TRIVY_GATE_TIMEOUT_MIN = '30'
    }
    stages {
        // ══════════════════════════════════════════════════
        //  STAGE 1 — CHECKOUT                    [SLACK 1/5]
        // ══════════════════════════════════════════════════
        stage('Checkout') {
            steps {
                script { env.CURRENT_STAGE = env.STAGE_NAME }
                slackSend(
                    channel: "${SLACK_CHANNEL}",
                    tokenCredentialId: "${SLACK_CRED}",
                    attachments: """[{
                        "color": "#439FE0",
                        "title": ":building_construction: Build Started",
                        "fields": [
                            {"title": "Environment", "value": "${ENV_LABEL}", "short": true},
                            {"title": "Build", "value": "#${BUILD_NUMBER}", "short": true},
                            {"title": "Site", "value": "${SITE_URL}", "short": false},
                            {"title": "Triggered by", "value": "${currentBuild.getBuildCauses()[0]?.shortDescription ?: 'Unknown'}", "short": false}
                        ],
                        "footer": "Jenkins CI | aclogistics-web (${ENV_LABEL})",
                        "ts": ${System.currentTimeMillis() / 1000L}
                    }]"""
                )
                git branch: "${GIT_BRANCH}",
                    credentialsId: 'aclogistics-fe-github-deploy-key',
                    url: "${GIT_REPO}"
                script {
                    // Guard against a misconfigured job. With Pipeline-from-SCM,
                    // Jenkins checks out the job's configured branch to READ this
                    // file, then the git step above checks out GIT_BRANCH to BUILD.
                    // Those two can disagree if ENVIRONMENT is set wrong, which
                    // would build one environment's code under another's identity.
                    // Fail here — before anything is built, pushed or deployed.
                    //
                    // name-rev is used rather than `rev-parse --abbrev-ref HEAD`
                    // because the git step can leave a detached HEAD, where
                    // rev-parse returns the literal string "HEAD".
                    def headRef = sh(
                        script: 'git name-rev --name-only HEAD 2>/dev/null || echo UNKNOWN',
                        returnStdout: true
                    ).trim()
                    if (!headRef.contains(env.GIT_BRANCH)) {
                        error("Branch mismatch: ENVIRONMENT=${params.ENVIRONMENT} expects '${env.GIT_BRANCH}' but HEAD resolves to '${headRef}'.")
                    }
                    echo "Environment '${params.ENVIRONMENT}' confirmed on branch '${env.GIT_BRANCH}' (HEAD: ${headRef})"
                }
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 2 — PREPARE
        // ══════════════════════════════════════════════════
        stage('Prepare') {
            steps {
                script {
                    env.CURRENT_STAGE = env.STAGE_NAME
                    env.SHORT_SHA  = sh(script: 'git rev-parse --short HEAD', returnStdout: true).trim()
                    env.IMAGE_TAG  = "${env.BUILD_NUMBER}-${env.SHORT_SHA}"
                    env.FULL_IMAGE = "${ECR_REGISTRY}/${ECR_REPO}:${IMAGE_NAME}-${env.IMAGE_TAG}"
                    env.LATEST_TAG = "${ECR_REGISTRY}/${ECR_REPO}:${IMAGE_NAME}-latest"
                    env.GIT_AUTHOR = sh(script: 'git log -1 --pretty=format:%an', returnStdout: true).trim()
                    env.COMMIT_MSG = sh(script: 'git log -1 --pretty=format:%s', returnStdout: true).trim()
                    echo "Building: ${env.FULL_IMAGE}"
                    // Every value resolved from the ENVIRONMENTS registry, printed
                    // so a build log proves what this job actually targeted.
                    echo """RESOLVED CONFIG
  ENVIRONMENT   = ${env.ENV_KEY}
  GIT_BRANCH    = ${env.GIT_BRANCH}
  ENV_LABEL     = ${env.ENV_LABEL}
  ECR_REPO      = ${env.ECR_REPO}
  IMAGE_NAME    = ${env.IMAGE_NAME}
  ECS_CLUSTER   = ${env.ECS_CLUSTER}
  ECS_SERVICE   = ${env.ECS_SERVICE}
  SITE_URL      = ${env.SITE_URL}
  SSM_PATH      = ${env.SSM_PATH}
  TASK_DEF_FILE = ${env.TASK_DEF_FILE}
  SLACK_CHANNEL = ${env.SLACK_CHANNEL}
  SECURITY GATE = CRITICAL:${env.GATE_ON_CRITICAL} HIGH:${env.GATE_ON_HIGH}"""
                }
                writeFile file: 'fetch-ssm.py', text: """
import subprocess, json, sys
result = subprocess.run(
    ['aws', 'ssm', 'get-parameters-by-path',
     '--path', '${SSM_PATH}',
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
        // ══════════════════════════════════════════════════
        //  STAGE 3 — ECR LOGIN
        // ══════════════════════════════════════════════════
        stage('ECR Login') {
            steps {
                script { env.CURRENT_STAGE = env.STAGE_NAME }
                sh """
                    aws ecr get-login-password --region ${AWS_REGION} | \
                    docker login --username AWS --password-stdin ${ECR_REGISTRY}
                """
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 4 — BUILD IMAGE                    [no slack]
        //  Metrics are captured here but announced later, so
        //  the scan result lands in Slack first.
        // ══════════════════════════════════════════════════
        stage('Build Image') {
            steps {
                script {
                    env.CURRENT_STAGE = env.STAGE_NAME
                    def buildStart = System.currentTimeMillis()
                    sh """
                        docker build \
                            --pull \
                            --provenance=false \
                            \$(awk -F= '{printf "--build-arg %s=%s ", \$1, substr(\$0, index(\$0,"=")+1)}' .build-args.env) \
                            --tag ${IMAGE_NAME}:${env.IMAGE_TAG} \
                            .
                    """
                    // Groovy's '/' returns BigDecimal even for integers, and BigDecimal
                    // has no mod() — use intdiv() for integer division.
                    long elapsed = (System.currentTimeMillis() - buildStart).intdiv(1000)
                    env.BUILD_DURATION = "${elapsed.intdiv(60)}m ${elapsed % 60}s"
                    env.IMAGE_SIZE = sh(
                        script: "docker images --format '{{.Size}}' ${IMAGE_NAME}:${env.IMAGE_TAG} | head -1",
                        returnStdout: true
                    ).trim()
                    echo "Image built in ${env.BUILD_DURATION} — size ${env.IMAGE_SIZE}"
                }
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 5 — TRIVY SCAN                  [SLACK 2/5]
        // ══════════════════════════════════════════════════
        stage('Trivy Scan') {
            steps {
                script {
                    env.CURRENT_STAGE = env.STAGE_NAME
                    withCredentials([string(credentialsId: 'jira-api-token', variable: 'JIRA_TOKEN')]) {
                        sh """
                            trivy image \
                                --exit-code 0 \
                                --severity HIGH,CRITICAL \
                                --format json \
                                --output trivy-report.json \
                                --no-progress \
                                ${IMAGE_NAME}:${env.IMAGE_TAG}
                            trivy image \
                                --exit-code 0 \
                                --severity HIGH,CRITICAL \
                                --format table \
                                --output trivy-report.txt \
                                --no-progress \
                                ${IMAGE_NAME}:${env.IMAGE_TAG}
                        """
                        echo "=== TRIVY SCAN REPORT ==="
                        sh "cat trivy-report.txt"
                        writeFile file: 'trivy-jira.py', text: """
import json, sys, os, base64, hashlib, urllib.request, urllib.error, urllib.parse
from datetime import datetime, timezone
SCAN_TIMESTAMP = datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')
JIRA_BASE_URL  = '${JIRA_BASE_URL}'
JIRA_EMAIL     = '${JIRA_EMAIL}'
JIRA_TOKEN     = os.environ['JIRA_TOKEN']
JIRA_PROJECT   = '${JIRA_PROJECT}'
JIRA_LABEL     = '${JIRA_LABEL}'
BUILD_NUMBER   = '${BUILD_NUMBER}'
SHORT_SHA      = '${env.SHORT_SHA}'
BUILD_URL      = '${BUILD_URL}'
IMAGE_NAME     = '${IMAGE_NAME}:${env.IMAGE_TAG}'
CVE_IDS_MARKER = 'CVE_IDS_MARKER: '
auth    = base64.b64encode(f'{JIRA_EMAIL}:{JIRA_TOKEN}'.encode()).decode()
headers = {'Authorization': f'Basic {auth}', 'Content-Type': 'application/json', 'Accept': 'application/json'}
def jira_req(method, path, data=None):
    if path.startswith('agile/'):
        url = f'{JIRA_BASE_URL}/rest/{path}'
    else:
        url = f'{JIRA_BASE_URL}/rest/api/3/{path}'
    body = json.dumps(data).encode() if data else None
    req  = urllib.request.Request(url, data=body, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req) as resp:
            body = resp.read()
            return json.loads(body) if body else None
    except urllib.error.HTTPError as e:
        print(f'[Jira] HTTP {e.code}: {e.read().decode()}')
        return None
with open('trivy-report.json') as f:
    trivy_data = json.load(f)
cves = []
for result in trivy_data.get('Results', []):
    for vuln in result.get('Vulnerabilities', []) or []:
        if vuln.get('Severity') in ('HIGH', 'CRITICAL'):
            cves.append({'id': vuln.get('VulnerabilityID','N/A'), 'severity': vuln.get('Severity','N/A'), 'pkg': vuln.get('PkgName','N/A'), 'installed': vuln.get('InstalledVersion','N/A'), 'fixed': vuln.get('FixedVersion','N/A'), 'title': (vuln.get('Title','') or '')[:120]})
cve_ids = set(c['id'] for c in cves)
critical_count = sum(1 for c in cves if c['severity'] == 'CRITICAL')
high_count     = sum(1 for c in cves if c['severity'] == 'HIGH')
print(f'[Trivy] Found {len(cves)} CVEs — CRITICAL: {critical_count}, HIGH: {high_count}')
cve_fingerprint = hashlib.md5(','.join(sorted(cve_ids)).encode()).hexdigest()[:8] if cve_ids else 'clean'
cve_fp_label    = f'cve-fp-{cve_fingerprint}'
jql    = f'project = {JIRA_PROJECT} AND labels = "{JIRA_LABEL}" AND statusCategory != Done ORDER BY created DESC'
search = jira_req('POST', 'search/jql', {'jql': jql, 'maxResults': 10, 'fields': ['summary','status','description','labels']})
existing_ticket = None; existing_fp_label = None
def add_comment(key, text):
    jira_req('POST', f'issue/{key}/comment', {'body':{'type':'doc','version':1,'content':[{'type':'paragraph','content':[{'type':'text','text':text}]}]}})
    print(f'[Jira] Comment added to {key}.')
def close_ticket(key):
    trans = jira_req('GET', f'issue/{key}/transitions')
    done_id = next((t['id'] for t in (trans or {}).get('transitions',[]) if t['name'].lower() in ('done','close','closed','resolved','complete')), None)
    if not done_id: return
    add_comment(key, f'All vulnerabilities resolved. Build #{BUILD_NUMBER} (commit {SHORT_SHA}) clean. Auto-closing.')
    jira_req('POST', f'issue/{key}/transitions', {'transition':{'id':done_id}}); print(f'[Jira] Closed {key}.')
def add_bypass_comment(key):
    add_comment(key, f'Build #{BUILD_NUMBER} (commit {SHORT_SHA}) — same CVEs still present. Bypassing ticket creation.')
def migrate_and_close_duplicate(dup_key, active_key):
    dup_issue = jira_req('GET', f'issue/{dup_key}?fields=subtasks,description')
    if not dup_issue: return
    subtasks = dup_issue.get('fields', {}).get('subtasks', [])
    migrated = []; failed = []
    for st in subtasks:
        sk = st['key']
        summary = st.get('fields', {}).get('summary', '')
        result = jira_req('PUT', f'issue/{sk}', {'fields': {'parent': {'key': active_key}}})
        if result is not None:
            migrated.append(sk)
            print(f'[Jira] Migrated sub-task {sk} ("{summary[:50]}") → {active_key}')
        else:
            failed.append(sk)
            print(f'[Jira] WARNING: Failed to migrate sub-task {sk} — will link instead')
            jira_req('POST', f'issue/{sk}/comment', {'body': {'type': 'doc', 'version': 1, 'content': [{'type': 'paragraph', 'content': [{'type': 'text', 'text': f'Parent ticket {dup_key} was superseded by {active_key}. This sub-task could not be migrated automatically — please re-link manually.'}]}]}})
    migrated_summary = ', '.join(migrated) if migrated else 'None'
    failed_summary   = ', '.join(failed)   if failed   else 'None'
    add_comment(dup_key,
        f'Superseded by {active_key}. This ticket was created by a prior pipeline run that incorrectly '
        f'opened new tickets instead of updating the existing one. '
        f'Sub-tasks migrated to {active_key}: {migrated_summary}. '
        f'Sub-tasks that could not be migrated: {failed_summary}. Auto-closing.'
    )
    close_ticket(dup_key)
    return migrated, failed
if search and search.get('issues'):
    all_open = search['issues']
    existing_ticket   = all_open[0]
    existing_fp_label = next((l for l in existing_ticket['fields'].get('labels',[]) if l.startswith('cve-fp-')), None)
    print(f'[Jira] Active ticket: {existing_ticket["key"]} fp={existing_fp_label} | Open duplicates: {len(all_open)-1}')
    for dup in all_open[1:]:
        print(f'[Jira] Migrating sub-tasks and closing duplicate: {dup["key"]} → {existing_ticket["key"]}')
        migrate_and_close_duplicate(dup['key'], existing_ticket['key'])
def get_old_cve_ids_from_ticket(key):
    issue = jira_req('GET', f'issue/{key}?fields=description')
    if not issue: return set()
    def walk(node):
        if isinstance(node, dict):
            if node.get('type') == 'text' and CVE_IDS_MARKER in node.get('text',''):
                return set(i.strip() for i in node['text'].split(CVE_IDS_MARKER,1)[1].strip().split(',') if i.strip())
            for child in node.get('content', []):
                r = walk(child)
                if r is not None: return r
        elif isinstance(node, list):
            for item in node:
                r = walk(item)
                if r is not None: return r
        return None
    return walk(issue.get('fields',{}).get('description') or {}) or set()
def get_resolved_cve_subtask_keys(key):
    issue = jira_req('GET', f'issue/{key}?fields=subtasks')
    if not issue: return {}
    resolved = {}
    for st in issue.get('fields',{}).get('subtasks',[]):
        s = st.get('fields',{}).get('summary','')
        if '[Resolved]' in s:
            try: resolved[s.split('[Resolved]')[1].strip().split('—')[0].strip()] = st['key']
            except: pass
    return resolved
def build_description(cves, cve_ids, resolved_subtasks=None, new_cve_ids=None):
    resolved_subtasks = resolved_subtasks or {}
    new_cve_ids = new_cve_ids or set()
    has_remarks = bool(resolved_subtasks) or bool(new_cve_ids)
    def th(t): return {'type':'tableHeader','content':[{'type':'paragraph','content':[{'type':'text','text':t,'marks':[{'type':'strong'}]}]}]}
    def td(t,marks=None): return {'type':'tableCell','content':[{'type':'paragraph','content':[{'type':'text','text':t,'marks':marks or []}]}]}
    headers = [th('CVE ID'),th('Severity'),th('Package'),th('Installed'),th('Fixed In'),th('Description')]
    if has_remarks: headers.append(th('Remarks'))
    rows = []
    for c in sorted(cves, key=lambda x:(x['severity'],x['id'])):
        cells = [td(c['id'],[{'type':'strong'}]),td(c['severity']),td(c['pkg']),td(c['installed']),td(c['fixed']),td(c['title'])]
        if has_remarks:
            if c['id'] in new_cve_ids:
                cells.append(td(f'Newly detected — {SCAN_TIMESTAMP}', [{'type':'strong'}]))
            else:
                cells.append(td('—'))
        rows.append({'type':'tableRow','content':cells})
    for cve_id in sorted(resolved_subtasks):
        sk = resolved_subtasks[cve_id]; url = f'{JIRA_BASE_URL}/browse/{sk}'
        rm = [{'type':'text','text':sk,'marks':[{'type':'link','attrs':{'href':url}}]}] if sk else [{'type':'text','text':'—'}]
        cells = [td(cve_id,[{'type':'strong'},{'type':'strike'}]),td('RESOLVED',[{'type':'strike'}]),td('—'),td('—'),td('—'),td('—'),{'type':'tableCell','content':[{'type':'paragraph','content':rm}]}]
        rows.append({'type':'tableRow','content':cells})
    return {'type':'doc','version':1,'content':[
        {'type':'paragraph','content':[{'type':'text','text':'Trivy scan detected HIGH/CRITICAL vulnerabilities in image '},{'type':'text','text':IMAGE_NAME,'marks':[{'type':'code'}]}]},
        {'type':'paragraph','content':[{'type':'text','text':f'Build: #{BUILD_NUMBER} | Commit: {SHORT_SHA}'}]},
        {'type':'paragraph','content':[{'type':'text','text':'Jenkins Build: '},{'type':'text','text':BUILD_URL,'marks':[{'type':'link','attrs':{'href':BUILD_URL}}]}]},
        {'type':'table','attrs':{'isNumberColumnEnabled':False,'layout':'default'},'content':[{'type':'tableRow','content':headers},*rows]},
        {'type':'paragraph','content':[{'type':'text','text':f'CVE_IDS_MARKER: {",".join(sorted(cve_ids))}','marks':[{'type':'em'}]}]},
    ]}
def add_to_active_sprint(issue_key):
    boards = jira_req('GET', f'agile/1.0/board?projectKeyOrId={JIRA_PROJECT}&type=scrum') or {}
    board_list = boards.get('values', [])
    if not board_list: print(f'[Jira] No scrum board found — skipping sprint.'); return
    board_id = board_list[0]['id']
    sprints  = jira_req('GET', f'agile/1.0/board/{board_id}/sprint?state=active') or {}
    sprint_list = sprints.get('values', [])
    if not sprint_list: print(f'[Jira] No active sprint — skipping.'); return
    sprint_id = sprint_list[0]['id']
    jira_req('POST', f'agile/1.0/sprint/{sprint_id}/issue', {'issues': [issue_key]})
    print(f'[Jira] {issue_key} added to sprint {sprint_list[0].get("name",sprint_id)}.')
def create_ticket(cves, cve_ids):
    severity_tag = 'CRITICAL' if any(c['severity']=='CRITICAL' for c in cves) else 'HIGH'
    result = jira_req('POST', 'issue', {'fields': {'project':{'key':JIRA_PROJECT},'summary':f'[Trivy] {severity_tag} vulnerabilities in {IMAGE_NAME} — Build #{BUILD_NUMBER}','description':build_description(cves,cve_ids),'issuetype':{'name':'Task'},'labels':[JIRA_LABEL,'security','trivy',cve_fp_label]}})
    if result: add_to_active_sprint(result['key']); print(f'[Jira] Created: {result["key"]}'); return result['key']
    return None
_subtask_type_cache = []
def get_subtask_type():
    # Projects name their sub-task type differently (DEVOPS vs BCP), so ask
    # Jira rather than hardcoding. Returns '' if the project has none.
    if not _subtask_type_cache:
        meta = jira_req('GET', 'issue/createmeta/' + JIRA_PROJECT + '/issuetypes') or {}
        found = next((t['name'] for t in meta.get('issueTypes', []) if t.get('subtask')), '')
        _subtask_type_cache.append(found)
        print('[Jira] Sub-task issue type: ' + (found or 'NONE — sub-tasks will be skipped'))
    return _subtask_type_cache[0]
def create_subtask(parent_key, cve_id):
    subtask_type = get_subtask_type()
    if not subtask_type: return None
    result = jira_req('POST', 'issue', {'fields': {'project':{'key':JIRA_PROJECT},'summary':f'[Resolved] {cve_id} — Build #{BUILD_NUMBER}','issuetype':{'name':subtask_type},'parent':{'key':parent_key},'description':{'type':'doc','version':1,'content':[{'type':'paragraph','content':[{'type':'text','text':f'CVE {cve_id} resolved in build #{BUILD_NUMBER} (commit {SHORT_SHA}). Auto-closed.'}]}]}}})
    if not result: return None
    sk = result['key']
    trans = jira_req('GET', f'issue/{sk}/transitions')
    done_id = next((t['id'] for t in (trans or {}).get('transitions',[]) if t['name'].lower() in ('done','close','closed','resolved','complete')), None)
    if done_id: jira_req('POST', f'issue/{sk}/transitions', {'transition':{'id':done_id}}); print(f'[Jira] Sub-task {sk} closed.')
    return sk
jira_ticket_key = None
resolved_subtasks = {}
old_cve_ids = set()
new_cve_ids_detected = set()
resolved_cve_ids_detected = set()
remaining_old_cves = set()
if not cve_ids:
    if existing_ticket: close_ticket(existing_ticket['key']); jira_ticket_key = existing_ticket['key']
else:
    if not existing_ticket:
        jira_ticket_key = create_ticket(cves, cve_ids)
    else:
        ticket_key = existing_ticket['key']
        if existing_fp_label == cve_fp_label:
            add_bypass_comment(ticket_key); resolved_subtasks = get_resolved_cve_subtask_keys(ticket_key); jira_ticket_key = ticket_key
        elif existing_fp_label is None:
            existing_labels = existing_ticket['fields'].get('labels',[])
            jira_req('PUT', f'issue/{ticket_key}', {'fields':{'labels':existing_labels+[cve_fp_label]}})
            add_bypass_comment(ticket_key); resolved_subtasks = get_resolved_cve_subtask_keys(ticket_key); jira_ticket_key = ticket_key
        else:
            old_cve_ids = get_old_cve_ids_from_ticket(ticket_key)
            resolved_cve_ids_detected = old_cve_ids - cve_ids
            remaining_old_cves = old_cve_ids & cve_ids
            new_cve_ids_detected = cve_ids - old_cve_ids
            already_resolved_map = get_resolved_cve_subtask_keys(ticket_key)
            already_resolved_cves = set(already_resolved_map.keys())
            new_to_resolve = resolved_cve_ids_detected - already_resolved_cves
            resolved_subtasks = dict(already_resolved_map)
            for cve_id in sorted(new_to_resolve):
                sk = create_subtask(ticket_key, cve_id)
                if sk: resolved_subtasks[cve_id] = sk
            existing_labels = existing_ticket['fields'].get('labels',[])
            updated_labels = [l for l in existing_labels if not l.startswith('cve-fp-')] + [cve_fp_label]
            jira_req('PUT', f'issue/{ticket_key}', {'fields': {'description': build_description(cves, cve_ids, resolved_subtasks, new_cve_ids_detected), 'labels': updated_labels}})
            new_list = ', '.join(sorted(new_cve_ids_detected)) if new_cve_ids_detected else 'None'
            res_list = ', '.join(sorted(resolved_cve_ids_detected)) if resolved_cve_ids_detected else 'None'
            pen_list = ', '.join(sorted(remaining_old_cves)) if remaining_old_cves else 'None'
            delta_msg = (
                f'Build #{BUILD_NUMBER} (commit {SHORT_SHA}) — CVE Update | '
                f'NEW: {len(new_cve_ids_detected)} ({new_list}) | '
                f'RESOLVED: {len(resolved_cve_ids_detected)} ({res_list}) | '
                f'PENDING: {len(remaining_old_cves)} ({pen_list}) | '
                f'Sub-tasks created: {len(new_to_resolve)}'
            )
            add_comment(ticket_key, delta_msg)
            jira_ticket_key = ticket_key
scan_color = 'danger' if critical_count > 0 else ('warning' if high_count > 0 else 'good')
scan_title = ':shield: Trivy Scan — Vulnerabilities Found' if cve_ids else ':white_check_mark: Trivy Scan — All Clear'
jira_link  = f'<{JIRA_BASE_URL}/browse/{jira_ticket_key}|{jira_ticket_key}>' if jira_ticket_key else 'None'
GATE_ON_CRITICAL = '${GATE_ON_CRITICAL}'
GATE_ON_HIGH     = '${GATE_ON_HIGH}'
gate_triggers = []
if critical_count > 0 and GATE_ON_CRITICAL == 'on':
    gate_triggers.append(f'{critical_count} CRITICAL')
if high_count > 0 and GATE_ON_HIGH == 'on':
    gate_triggers.append(f'{high_count} HIGH')
if gate_triggers:
    gate_status = ':no_entry: ' + ' + '.join(gate_triggers) + ' — build PAUSED awaiting approval'
elif critical_count > 0 or high_count > 0:
    gate_status = f':warning: Findings present but gate is OFF (CRITICAL={GATE_ON_CRITICAL}, HIGH={GATE_ON_HIGH}) — build continuing'
else:
    gate_status = ':white_check_mark: No HIGH or CRITICAL findings'
slack_fields = [{'title':'Image','value':IMAGE_NAME,'short':False},{'title':'CRITICAL','value':str(critical_count),'short':True},{'title':'HIGH','value':str(high_count),'short':True},{'title':'Security Gate','value':gate_status,'short':False},{'title':'Jira Ticket','value':jira_link,'short':False}]
if existing_ticket and (new_cve_ids_detected or resolved_cve_ids_detected or remaining_old_cves):
    slack_fields.append({'title':'CVE Delta','value':f'NEW: {len(new_cve_ids_detected)} | RESOLVED: {len(resolved_cve_ids_detected)} | PENDING: {len(remaining_old_cves)}','short':False})
    if new_cve_ids_detected: slack_fields.append({'title':'NEW CVEs','value':', '.join(sorted(new_cve_ids_detected)),'short':False})
    if resolved_cve_ids_detected: slack_fields.append({'title':'Resolved CVEs','value':', '.join(sorted(resolved_cve_ids_detected)),'short':False})
if resolved_subtasks:
    slack_fields.append({'title':'Resolved Sub-tasks','value':chr(10).join(f':white_check_mark: <{JIRA_BASE_URL}/browse/{sk}|{sk}> — {cve_id}' for cve_id,sk in sorted(resolved_subtasks.items())),'short':False})
with open('trivy-slack.txt','w') as f:
    f.write(json.dumps([{'color':scan_color,'title':scan_title,'fields':slack_fields,'footer':f'Jenkins CI | aclogistics-web (${ENV_LABEL}) | <{BUILD_URL}artifact/trivy-report.txt|Download Report>'}]))
# Hand the counts back to Groovy so the Security Gate stage knows whether to fire.
with open('trivy-counts.txt','w') as f:
    f.write(f'{critical_count} {high_count}')
print(f'[Done] CVEs: {len(cves)}, CRITICAL: {critical_count}, HIGH: {high_count}, Jira: {jira_ticket_key or "N/A"}, NEW: {len(new_cve_ids_detected)}, RESOLVED: {len(resolved_cve_ids_detected)}, PENDING: {len(remaining_old_cves)}')
"""
                        sh 'JIRA_TOKEN=$JIRA_TOKEN python3 trivy-jira.py'
                        script {
                            // Lift the counts into env BEFORE post{always} deletes the file,
                            // so the Security Gate stage can read them.
                            def parts = readFile('trivy-counts.txt').trim().split(/\s+/)
                            env.TRIVY_CRITICAL = parts[0]
                            env.TRIVY_HIGH     = parts[1]
                            echo "Trivy: ${env.TRIVY_CRITICAL} CRITICAL, ${env.TRIVY_HIGH} HIGH"

                            def attachment = readFile('trivy-slack.txt').trim()
                            slackSend(
                                channel: "${SLACK_CHANNEL}",
                                tokenCredentialId: "${SLACK_CRED}",
                                attachments: attachment
                            )
                        }
                    }
                }
            }
            post {
                always {
                    archiveArtifacts artifacts: 'trivy-report.txt', allowEmptyArchive: true
                    sh 'rm -f trivy-jira.py trivy-report.json trivy-slack.txt trivy-counts.txt || true'
                }
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 5b — SECURITY GATE            [conditional]
        //
        //  Fires ONLY when the scan found CRITICAL CVEs.
        //  HIGH-only findings skip this stage entirely and the
        //  build continues automatically.
        //
        //  Placed before Push to ECR, so aborting here means
        //  nothing ever reaches the registry or ECS.
        // ══════════════════════════════════════════════════
        stage('Security Gate') {
            when {
                anyOf {
                    allOf {
                        expression { return env.GATE_ON_CRITICAL == 'on' }
                        expression { return (env.TRIVY_CRITICAL ?: '0').toInteger() > 0 }
                    }
                    allOf {
                        expression { return env.GATE_ON_HIGH == 'on' }
                        expression { return (env.TRIVY_HIGH ?: '0').toInteger() > 0 }
                    }
                }
            }
            steps {
                script {
                    env.CURRENT_STAGE = env.STAGE_NAME

                    // Which severity actually tripped the gate? Either or both.
                    def reasons = []
                    if (env.GATE_ON_CRITICAL == 'on' && (env.TRIVY_CRITICAL ?: '0').toInteger() > 0) {
                        reasons.add("${env.TRIVY_CRITICAL} CRITICAL")
                    }
                    if (env.GATE_ON_HIGH == 'on' && (env.TRIVY_HIGH ?: '0').toInteger() > 0) {
                        reasons.add("${env.TRIVY_HIGH} HIGH")
                    }
                    env.GATE_REASON = reasons.join(' + ')

                    slackSend(
                        channel: "${SLACK_CHANNEL}",
                        tokenCredentialId: "${SLACK_CRED}",
                        attachments: """[{
                            "color": "danger",
                            "title": ":no_entry: Security Gate — Approval Required",
                            "fields": [
                                {"title": "CRITICAL", "value": "${env.TRIVY_CRITICAL}", "short": true},
                                {"title": "HIGH", "value": "${env.TRIVY_HIGH}", "short": true},
                                {"title": "Triggered by", "value": "${env.GATE_REASON}", "short": false},
                                {"title": "Build", "value": "#${BUILD_NUMBER}", "short": true},
                                {"title": "Auto-abort in", "value": "${TRIVY_GATE_TIMEOUT_MIN} min", "short": true},
                                {"title": "Action Required", "value": "<${BUILD_URL}input|Approve or abort this build in Jenkins>", "short": false}
                            ],
                            "footer": "Jenkins CI | aclogistics-web (${ENV_LABEL}) | Nothing pushed to ECR yet",
                            "ts": ${System.currentTimeMillis() / 1000L}
                        }]"""
                    )

                    // Default is 'Abort build' — a careless Submit is fail-safe.
                    def decision = 'Abort build'
                    def timedOut = false
                    try {
                        timeout(time: "${TRIVY_GATE_TIMEOUT_MIN}".toInteger(), unit: 'MINUTES') {
                            decision = input(
                                message: "Trivy found ${env.GATE_REASON} in ${IMAGE_NAME}:${env.IMAGE_TAG}. Continue?",
                                ok: 'Submit',
                                parameters: [
                                    choice(
                                        name: 'ACTION',
                                        choices: ['Abort build', 'Continue and deploy'],
                                        description: 'Review the archived Trivy report and the Jira ticket before continuing.'
                                    )
                                ]
                            )
                        }
                    } catch (err) {
                        // Thrown both by the timeout expiring and by clicking Abort.
                        timedOut = true
                        decision = 'Abort build'
                    }

                    if (decision != 'Continue and deploy') {
                        env.GATE_ABORTED = 'true'
                        def why = timedOut
                            ? "No response within ${TRIVY_GATE_TIMEOUT_MIN} minutes — auto-aborted."
                            : "Aborted at the security gate by the reviewer."
                        slackSend(
                            channel: "${SLACK_CHANNEL}",
                            tokenCredentialId: "${SLACK_CRED}",
                            attachments: """[{
                                "color": "danger",
                                "title": ":octagonal_sign: Security Gate — Build Stopped",
                                "fields": [
                                    {"title": "Triggered by", "value": "${env.GATE_REASON}", "short": true},
                                    {"title": "Build", "value": "#${BUILD_NUMBER}", "short": true},
                                    {"title": "Reason", "value": "${why}", "short": false},
                                    {"title": "Commit", "value": "`${env.SHORT_SHA}` ${env.COMMIT_MSG}", "short": false}
                                ],
                                "footer": "Not pushed to ECR. ${ECS_SERVICE} unchanged. | <${BUILD_URL}|View Build>",
                                "ts": ${System.currentTimeMillis() / 1000L}
                            }]"""
                        )
                        error("Security gate: ${why} (${env.GATE_REASON})")
                    }

                    slackSend(
                        channel: "${SLACK_CHANNEL}",
                        tokenCredentialId: "${SLACK_CRED}",
                        attachments: """[{
                            "color": "warning",
                            "title": ":unlock: Security Gate — Override Approved",
                            "fields": [
                                {"title": "CRITICAL", "value": "${env.TRIVY_CRITICAL}", "short": true},
                                {"title": "HIGH", "value": "${env.TRIVY_HIGH}", "short": true},
                                {"title": "Build", "value": "#${BUILD_NUMBER}", "short": true},
                                {"title": "Decision", "value": "Proceeding to ECR and ECS despite CRITICAL findings.", "short": false}
                            ],
                            "footer": "Jenkins CI | aclogistics-web (${ENV_LABEL}) | <${BUILD_URL}|View Build>",
                            "ts": ${System.currentTimeMillis() / 1000L}
                        }]"""
                    )
                }
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 6 — IMAGE REPORT                [SLACK 3/5]
        //  Announces the build metrics captured in Stage 4.
        // ══════════════════════════════════════════════════
        stage('Image Report') {
            steps {
                script { env.CURRENT_STAGE = env.STAGE_NAME }
                slackSend(
                    channel: "${SLACK_CHANNEL}",
                    tokenCredentialId: "${SLACK_CRED}",
                    attachments: """[{
                        "color": "#439FE0",
                        "title": ":hammer_and_wrench: Image Built",
                        "fields": [
                            {"title": "Build", "value": "#${BUILD_NUMBER}", "short": true},
                            {"title": "Duration", "value": "${env.BUILD_DURATION}", "short": true},
                            {"title": "Image Size", "value": "${env.IMAGE_SIZE}", "short": true},
                            {"title": "Author", "value": "${env.GIT_AUTHOR}", "short": true},
                            {"title": "Commit", "value": "`${env.SHORT_SHA}` ${env.COMMIT_MSG}", "short": false}
                        ],
                        "footer": "Jenkins CI | aclogistics-web (${ENV_LABEL})",
                        "ts": ${System.currentTimeMillis() / 1000L}
                    }]"""
                )
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 7 — PUSH TO ECR                 [SLACK 4/5]
        // ══════════════════════════════════════════════════
        stage('Push to ECR') {
            steps {
                script {
                    env.CURRENT_STAGE = env.STAGE_NAME
                    sh """
                        docker tag  ${IMAGE_NAME}:${env.IMAGE_TAG} ${env.FULL_IMAGE}
                        docker push ${env.FULL_IMAGE}
                        docker tag  ${IMAGE_NAME}:${env.IMAGE_TAG} ${env.LATEST_TAG}
                        docker push ${env.LATEST_TAG}
                    """
                    // Compressed size as stored in ECR (differs from local uncompressed size)
                    env.ECR_SIZE = sh(
                        script: """
                            BYTES=\$(aws ecr describe-images \
                                --repository-name ${ECR_REPO} \
                                --image-ids imageTag=${IMAGE_NAME}-${env.IMAGE_TAG} \
                                --region ${AWS_REGION} \
                                --query 'imageDetails[0].imageSizeInBytes' \
                                --output text 2>/dev/null || echo 0)
                            awk -v b="\$BYTES" 'BEGIN { printf "%.1f MB", b/1024/1024 }'
                        """,
                        returnStdout: true
                    ).trim()
                    slackSend(
                        channel: "${SLACK_CHANNEL}",
                        tokenCredentialId: "${SLACK_CRED}",
                        attachments: """[{
                            "color": "#439FE0",
                            "title": ":package: Pushed to ECR",
                            "fields": [
                                {"title": "Repository", "value": "${ECR_REPO}", "short": true},
                                {"title": "Build", "value": "#${BUILD_NUMBER}", "short": true},
                                {"title": "Tag", "value": "`${IMAGE_NAME}-${env.IMAGE_TAG}`", "short": false},
                                {"title": "Size (compressed in ECR)", "value": "${env.ECR_SIZE}", "short": true},
                                {"title": "Size (local uncompressed)", "value": "${env.IMAGE_SIZE}", "short": true}
                            ],
                            "footer": "Jenkins CI | aclogistics-web (${ENV_LABEL})",
                            "ts": ${System.currentTimeMillis() / 1000L}
                        }]"""
                    )
                }
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 8 — DEPLOY TO ECS               [SLACK 5/5]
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
                    if (count == '1') {
                        echo "ECS service ${ECS_SERVICE} found — deploying."
                        return true
                    }
                    // A missing service used to be a silent echo, which meant a
                    // pipeline pointed at infrastructure that doesn't exist yet
                    // reported a fully green build having deployed nothing.
                    // Say so loudly instead.
                    echo "ECS service ${ECS_SERVICE} not found — skipping deploy."
                    slackSend(
                        channel: "${SLACK_CHANNEL}",
                        tokenCredentialId: "${SLACK_CRED}",
                        attachments: """[{
                            "color": "warning",
                            "title": ":warning: Deploy Skipped — ECS Service Not Found",
                            "fields": [
                                {"title": "Environment", "value": "${ENV_LABEL}", "short": true},
                                {"title": "Build", "value": "#${BUILD_NUMBER}", "short": true},
                                {"title": "Expected Service", "value": "${ECS_SERVICE}", "short": false},
                                {"title": "Cluster", "value": "${ECS_CLUSTER}", "short": false},
                                {"title": "Impact", "value": "Image was pushed to ECR but nothing was deployed.", "short": false}
                            ],
                            "footer": "Jenkins CI | aclogistics-web (${ENV_LABEL}) | <${BUILD_URL}|View Build>",
                            "ts": ${System.currentTimeMillis() / 1000L}
                        }]"""
                    )
                    return false
                }
            }
            steps {
                script {
                    env.CURRENT_STAGE = env.STAGE_NAME
                    // ── Capture the task definition running BEFORE we touch anything
                    env.OLD_TASK_DEF = sh(
                        script: """
                            aws ecs describe-services \
                                --cluster ${ECS_CLUSTER} \
                                --services ${ECS_SERVICE} \
                                --region ${AWS_REGION} \
                                --query 'services[0].taskDefinition' \
                                --output text
                        """,
                        returnStdout: true
                    ).trim()
                    echo "Current task definition: ${env.OLD_TASK_DEF}"

                    // ── Register a new revision with the freshly pushed image
                    env.NEW_TASK_DEF = sh(
                        script: """
                            aws ecs describe-task-definition \
                                --task-definition ${env.OLD_TASK_DEF} \
                                --region ${AWS_REGION} \
                                --query 'taskDefinition' \
                                --output json | \
                                jq --arg IMAGE "${env.FULL_IMAGE}" 'del(.taskDefinitionArn,.revision,.status,.requiresAttributes,.compatibilities,.registeredAt,.registeredBy) | .containerDefinitions[0].image = \$IMAGE' \
                                > ${TASK_DEF_FILE}
                            aws ecs register-task-definition \
                                --region ${AWS_REGION} \
                                --cli-input-json file://${TASK_DEF_FILE} \
                                --query 'taskDefinition.taskDefinitionArn' \
                                --output text
                        """,
                        returnStdout: true
                    ).trim()
                    echo "New task definition: ${env.NEW_TASK_DEF}"

                    // ── Trigger the rolling deployment
                    sh """
                        aws ecs update-service \
                            --cluster ${ECS_CLUSTER} \
                            --service ${ECS_SERVICE} \
                            --task-definition ${env.NEW_TASK_DEF} \
                            --force-new-deployment \
                            --region ${AWS_REGION} > /dev/null
                        rm -f ${TASK_DEF_FILE}
                    """

                    // ── VERIFY the service actually rolled over.
                    //    Warn-only: a timeout must never fail the build, so we
                    //    swallow the exit code and read back the live state instead.
                    echo "Waiting for ECS service to stabilize (up to ~10 min)..."
                    def waitResult = sh(
                        script: """
                            aws ecs wait services-stable \
                                --cluster ${ECS_CLUSTER} \
                                --services ${ECS_SERVICE} \
                                --region ${AWS_REGION} > /dev/null 2>&1 && echo STABLE || echo TIMEOUT
                        """,
                        returnStdout: true
                    ).trim()

                    // ── Read back what the service is ACTUALLY running now
                    def liveTaskDef = sh(
                        script: """
                            aws ecs describe-services \
                                --cluster ${ECS_CLUSTER} \
                                --services ${ECS_SERVICE} \
                                --region ${AWS_REGION} \
                                --query 'services[0].taskDefinition' \
                                --output text
                        """,
                        returnStdout: true
                    ).trim()
                    def runningCount = sh(
                        script: """
                            aws ecs describe-services \
                                --cluster ${ECS_CLUSTER} \
                                --services ${ECS_SERVICE} \
                                --region ${AWS_REGION} \
                                --query 'services[0].runningCount' \
                                --output text
                        """,
                        returnStdout: true
                    ).trim()
                    def desiredCount = sh(
                        script: """
                            aws ecs describe-services \
                                --cluster ${ECS_CLUSTER} \
                                --services ${ECS_SERVICE} \
                                --region ${AWS_REGION} \
                                --query 'services[0].desiredCount' \
                                --output text
                        """,
                        returnStdout: true
                    ).trim()

                    def replaced = (liveTaskDef == env.NEW_TASK_DEF)
                    def stable   = (waitResult == 'STABLE')
                    env.DEPLOYED = 'true'
                    // The real verdict, exposed for the downstream QA trigger
                    // below. env.DEPLOYED is set unconditionally and is NOT a
                    // success signal.
                    env.DEPLOY_REPLACED = replaced.toString()
                    env.DEPLOY_STABLE   = stable.toString()

                    def oldRev  = env.OLD_TASK_DEF.tokenize('/').last()
                    def newRev  = env.NEW_TASK_DEF.tokenize('/').last()
                    def liveRev = liveTaskDef.tokenize('/').last()

                    def title, color, verdict
                    if (replaced && stable) {
                        title   = ':white_check_mark: Deploy to ECS — Service Replaced'
                        color   = 'good'
                        verdict = "Service is running the new revision and reached a stable state."
                    } else if (replaced && !stable) {
                        title   = ':warning: Deploy to ECS — Replaced, Not Yet Stable'
                        color   = 'warning'
                        verdict = "New revision is attached but the service did not stabilize within the wait window. Tasks may still be starting — check ECS."
                    } else {
                        title   = ':warning: Deploy to ECS — Rollover NOT Confirmed'
                        color   = 'warning'
                        verdict = "Service is still on `${liveRev}`. The new revision did not take effect. Check ECS events and task stopped reasons."
                    }
                    echo "ECS verify — wait=${waitResult} replaced=${replaced} live=${liveRev} running=${runningCount}/${desiredCount}"

                    slackSend(
                        channel: "${SLACK_CHANNEL}",
                        tokenCredentialId: "${SLACK_CRED}",
                        attachments: """[{
                            "color": "${color}",
                            "title": "${title}",
                            "fields": [
                                {"title": "Service", "value": "${ECS_SERVICE}", "short": false},
                                {"title": "Previous Revision", "value": "`${oldRev}`", "short": true},
                                {"title": "New Revision", "value": "`${newRev}`", "short": true},
                                {"title": "Now Running", "value": "`${liveRev}`", "short": true},
                                {"title": "Tasks", "value": "${runningCount}/${desiredCount} running", "short": true},
                                {"title": "Site", "value": "${SITE_URL}", "short": false},
                                {"title": "Status", "value": "${verdict}", "short": false}
                            ],
                            "footer": "Jenkins CI | aclogistics-web (${ENV_LABEL}) | <${BUILD_URL}|View Build>",
                            "ts": ${System.currentTimeMillis() / 1000L}
                        }]"""
                    )

                    // ── Hand off to the QA pipeline, but ONLY if the service
                    //    genuinely rolled over. If it did not, the running tasks
                    //    are still the OLD revision — testing them would produce
                    //    a green QA report attributed to this build, which is
                    //    worse than no report because nothing prompts anyone to
                    //    look. (Cf. the rev-13 rollback, where runningCount ==
                    //    desiredCount and HTTP 200 were true throughout.)
                    //
                    //    wait:false — QA takes ~10 minutes and must never hold
                    //    open, or turn red, a deploy that succeeded.
                    if (replaced && stable) {
                        echo "Deploy confirmed — triggering QA suite."
                        build job: 'aclogistics-web-dev-qa',
                              wait: false,
                              parameters: [
                                  string(name: 'ENVIRONMENT',    value: params.ENVIRONMENT),
                                  string(name: 'SITE_URL',       value: env.SITE_URL),
                                  string(name: 'UPSTREAM_BUILD', value: env.BUILD_NUMBER),
                                  string(name: 'TASK_DEF_REV',   value: newRev)
                              ]
                    } else {
                        // Never a silent skip: stage 8's own when{} guard once
                        // produced a fully green build that deployed nothing.
                        echo "QA SKIPPED — deploy not confirmed (replaced=${replaced}, stable=${stable})."
                        slackSend(
                            channel: "${SLACK_CHANNEL}",
                            tokenCredentialId: "${SLACK_CRED}",
                            attachments: """[{
                                "color": "warning",
                                "title": ":warning: QA Skipped — Deploy Not Confirmed",
                                "fields": [
                                    {"title": "Reason", "value": "Service did not confirm rollover to the new revision, so QA would have tested the OLD running tasks.", "short": false},
                                    {"title": "Replaced", "value": "${replaced}", "short": true},
                                    {"title": "Stable", "value": "${stable}", "short": true},
                                    {"title": "Now Running", "value": "`${liveRev}`", "short": true},
                                    {"title": "Expected", "value": "`${newRev}`", "short": true}
                                ],
                                "footer": "Jenkins CI | aclogistics-web (${ENV_LABEL}) | <${BUILD_URL}|View Build>",
                                "ts": ${System.currentTimeMillis() / 1000L}
                            }]"""
                        )
                    }
                }
            }
        }
        // ══════════════════════════════════════════════════
        //  STAGE 9 — LOCAL CLEANUP
        // ══════════════════════════════════════════════════
        stage('Local Cleanup') {
            steps {
                script { env.CURRENT_STAGE = env.STAGE_NAME }
                sh """
                    docker rmi ${IMAGE_NAME}:${env.IMAGE_TAG} || true
                    docker rmi ${env.FULL_IMAGE}               || true
                    docker rmi ${env.LATEST_TAG}               || true
                    rm -f .build-args.env fetch-ssm.py trivy-report.txt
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
            script {
                // The Security Gate already posted its own explanatory card —
                // don't double-notify for the same stop.
                if (env.GATE_ABORTED == 'true') {
                    echo "Build stopped at the security gate; failure card suppressed."
                } else {
                    slackSend(
                        channel: "${SLACK_CHANNEL}",
                        tokenCredentialId: "${SLACK_CRED}",
                        attachments: """[{
                            "color": "danger",
                            "title": ":x: Build Failed",
                            "fields": [
                                {"title": "Environment", "value": "${ENV_LABEL}", "short": true},
                                {"title": "Build", "value": "#${BUILD_NUMBER}", "short": true},
                                {"title": "Site", "value": "${SITE_URL}", "short": false},
                                {"title": "Author", "value": "${env.GIT_AUTHOR ?: 'N/A'}", "short": true},
                                {"title": "Failed Stage", "value": "${env.CURRENT_STAGE ?: 'Unknown'}", "short": true},
                                {"title": "Commit", "value": "`${env.SHORT_SHA ?: 'N/A'}` ${env.COMMIT_MSG ?: ''}", "short": false}
                            ],
                            "footer": "ECS unaffected. | <${BUILD_URL}console|View Console Log>",
                            "ts": ${System.currentTimeMillis() / 1000L}
                        }]"""
                    )
                }
            }
        }
        aborted {
            echo "Build #${BUILD_NUMBER} ABORTED — ${ECS_SERVICE} unaffected"
        }
    }
}
