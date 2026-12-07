pipeline {
    agent any 

    stages {
       stage ("build") {
            agent {
                docker {
                    image 'node:24-alpine'
                    reuseNode true // reuse the node for the next stages
                }
            }

            steps {

                step("clean up workspace") {
                    cleanWs()
                }

                step("build project") {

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
}