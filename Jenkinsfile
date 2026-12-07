pipeline {
    agent any

    options {
        timeout(time: 30, unit: 'MINUTES')
        timestamps()
        buildDiscarder(logRotator(numToKeepStr: '3'))
    }

    environment {
        GIT_TOKEN = credentials('GITHUB_TOKEN')
        REPO_URL = "github.com/JonanXavi/cypress_automation.git"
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
            steps {
                sh '''
                set +x
                git config user.email "jenkins@ci.com"
                git config user.name "jenkins"

                git worktree add allure-gh-pages gh-pages || git worktree add allure-gh-pages -b gh-pages

                find allure-gh-pages -mindepth 1 -maxdepth 1 -exec rm -rf -- {} +

                cp -a allure-report/. allure-gh-pages/

                git -C allure-gh-pages add .
                git -C allure-gh-pages commit -m "Allure Report - Build #${BUILD_NUMBER} - $(date)" || echo "No changes to commit"
                git -C allure-gh-pages push "https://x-access-token:${GIT_TOKEN}@${REPO_URL}" gh-pages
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