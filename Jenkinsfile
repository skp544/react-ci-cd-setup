pipeline {
    agent any

    stages {
        stage("hello world") {
            steps {
                echo "hello world"
            }
        }

        stage ("take approval") {
            steps {
                timeout(time: 5, unit: 'MINUTES') {
                    input message: "Do u want to proceed?" , ok: "Proceed"
                }
            }
        }

        stage ("build") {
            steps {
                sh '''
                    npm run build
                '''
            }
        }

        stage ("test") {
            steps {
                sh '''
                    npm run test
                '''
            }
        }
    }
}