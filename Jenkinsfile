pipeline {
    agent any 

    options {
        skipDefaultCheckout(true) // stop the default checkout
    }

    stages {

        stage("cleanup code") {
            steps {
                cleanWs()
            }
        }

        stage("checkout using scm") {
            steps {
                checkout scm
            }
        }

       stage ("build") {
            agent {
                docker {
                    image 'node:24-alpine'
                    reuseNode true // reuse the node for the next stages
                }
            }

            steps {

                    sh '''
                        ls -a
                        node --version
                        npm --version
                        npm ci --cache "$WORKSPACE/.npm"
                        npm run build
                        ls -l 
                    '''
                
            }
       }
    }
}