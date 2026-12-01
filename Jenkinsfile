pipeline {
  agent any

  options {
    timestamps()
    timeout(time: 20, unit: 'MINUTES')
  }

  triggers {
    pollSCM('H/5 * * * *')
  }

  environment {
    IMAGE_NAME = 'necrotic999/fop-tax-app'
    DOCKERHUB  = credentials('dockerhub-creds')
  }

  stages {
    stage('Test') {
      agent {
        docker {
          image 'node:22-alpine'
          args '-e HOME=/tmp'
          reuseNode true
        }
      }
      steps {
        sh 'npm install'
        sh 'npm test'
        sh 'npm run test:e2e'
      }
    }

    stage('Build image') {
      steps {
        sh 'docker build -t $IMAGE_NAME:$BUILD_NUMBER -t $IMAGE_NAME:latest .'
      }
    }

    stage('Push to Docker Hub') {
      steps {
        sh 'echo $DOCKERHUB_PSW | docker login -u $DOCKERHUB_USR --password-stdin'
        sh 'docker push $IMAGE_NAME:$BUILD_NUMBER'
        sh 'docker push $IMAGE_NAME:latest'
      }
    }
  }

  post {
    success {
      echo "Образ опубліковано: ${env.IMAGE_NAME}:${env.BUILD_NUMBER}"
    }
    failure {
      echo 'Збірка впала - дивіться Console Output'
    }
    always {
      sh 'docker logout || true'
    }
  }
}