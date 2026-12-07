pipeline {
    agent any

    options {
        timeout(time: 30, unit: 'MINUTES')
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '3'))
    }

    stages {
        stage('Build Test Environment') {
            steps {
                sh 'docker compose build --pull'
            }
        }

        stage('Execute Cypress UI Tests') {
            steps {
                withCredentials([
                    file(credentialsId: 'cypress-ui-dev', variable: 'ENV_DEV_FILE')
                ]) {
                    sh '''
                    set +x
                    cp "$ENV_DEV_FILE" .env.dev
                    docker compose run --rm tests-ui
                    '''
                }
            }
        }

        stage('Execute Cypress API Tests') {
            steps {
                withCredentials([
                    file(credentialsId: 'cypress-api-dev', variable: 'ENV_API_FILE')
                ]) {
                    sh '''
                    set +x
                    cp "$ENV_API_FILE" .env.api
                    docker compose run --rm tests-api
                    '''
                }
            }
        }

        stage('Generate Allure Test Report') {
            steps {
                sh 'docker compose run --rm report'
            }
        }

        stage('Publish Report to GitHub Pages') {
            environment {
                GIT_TOKEN = credentials('GITHUB_TOKEN')
                REPO_URL = "github.com/JonanXavi/cypress_automation.git"
            }
            steps {
                sh '''
                set +x
                set -eu

                if [ ! -s allure-report/index.html ]; then
                    echo 'Missing or empty Allure report: allure-report/index.html' >&2
                    exit 1
                fi

                publish_dir=$(mktemp -d)
                trap 'rm -rf -- "$publish_dir"' EXIT
                export GIT_ASKPASS="$publish_dir/git-askpass"
                export GIT_TERMINAL_PROMPT=0
                printf '%s\\n' '#!/bin/sh' 'echo "$GIT_TOKEN"' > "$GIT_ASKPASS"
                chmod 700 "$GIT_ASKPASS"

                pages_dir="$publish_dir/site"
                git -c credential.helper= clone --single-branch --depth 1 --branch gh-pages \
                    "https://x-access-token@$REPO_URL" "$pages_dir"

                git -C "$pages_dir" rm -rq --ignore-unmatch -- . ':(exclude,top)CNAME'
                cp -a allure-report/. "$pages_dir/"
                touch "$pages_dir/.nojekyll"
                git -C "$pages_dir" add -A

                if git -C "$pages_dir" diff --cached --quiet; then
                    echo 'The Allure report is already up to date on gh-pages.'
                    exit 0
                fi

                git -C "$pages_dir" -c user.email=jenkins@ci.com -c user.name=jenkins \
                    commit -qm "Allure Report - Build #${BUILD_NUMBER}"
                git -C "$pages_dir" -c credential.helper= push origin HEAD:refs/heads/gh-pages
                echo "Allure report pushed to gh-pages at $(git -C "$pages_dir" rev-parse --short HEAD)."
                '''
            }
        }
    }

    post {
        always {
            allure([
                includeProperties: false,
                results: [[path: 'allure-results']]
            ])

            archiveArtifacts artifacts: 'cypress/screenshots/**,cypress/videos/**,allure-report/**', allowEmptyArchive: true

            sh 'docker compose down'

            cleanWs()
        }

        success {
            echo '✅ UI tests passed'
        }

        failure {
            echo '❌ UI tests failed'
        }
    }
}