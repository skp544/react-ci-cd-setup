pipeline {
    agent any 

    stages {

        stage("cleanup code") {
            steps {
                cleanWs()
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