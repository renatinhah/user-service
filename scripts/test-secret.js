const AWS = require('aws-sdk');

// Configurar para LocalStack
const client = new AWS.SecretsManager({
  endpoint: 'http://localhost:4566',
  region: 'us-east-1',
  accessKeyId: 'test',
  secretAccessKey: 'test',
});

async function getSecret() {
  try {
    const data = await client.getSecretValue({ SecretId: 'user-db-secret' }).promise();
    console.log('Segredo recuperado:', data.SecretString);
  } catch (err) {
    console.error('Erro ao acessar o segredo:', err);
  }
}

getSecret();
