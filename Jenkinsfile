pipeline {
    agent any 

    environment {
        MY_VAR = "my value"
        NODE_ENV = "test"

        HOME = "${env.WORKSPACE}/.home"
        NPM_CONFIG_CACHE = "${env.WORKSPACE}/.npm"
        NPM_CONFIG_PREFIX = "${env.WORKSPACE}/.npm-global"

        VERCEL_TOKEN = credentials("VERCEL_TOKEN")
    }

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
                checkout scm // manually checkout the code
            }
        }

        stage("take approval") {
            steps {
                timeout(time: 1, unit: 'MINUTES') {
                     // some block
                    input message: 'Do you want to proceed?' , ok : "Proceed" 
                }
                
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

        stage("test") {
            agent {
                docker {
                    image 'node:24-alpine'
                    reuseNode true // reuse the node for the next stages
                }
            }

            steps {
                sh '''
                    npm test
                '''
            }
        }

        stage("deploy") {
            agent {
                docker {
                    image 'node:24-alpine'
                    reuseNode true // reuse the node for the next stages
                }
            }

            steps {
                sh '''
                    npm i -g vercel

                    export PATH="$(npm config get prefix)/bin:$PATH"

                    vercel --version
                    
                    echo $MY_VAR

                    vercel --prod --token=$VERCEL_TOKEN --confirm --name=vercel-ci-cd-project
                '''
            }
        }
    }
}
