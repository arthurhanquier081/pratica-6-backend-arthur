## Como rodar o projeto

1. **Instale as dependências:**
   ```bash
   npm install
Crie um arquivo .env com as variáveis necessárias:

Snippet de código
PORT=3000
CEP_API_URL=[https://viacep.com.br/ws](https://viacep.com.br/ws)
TIMEOUT=5000
Rode o servidor:

Bash
node server.js

## Endpoints da API
GET /cep/:cep - Consulta os dados de endereço a partir de um CEP de 8 dígitos.

## Exemplo de Uso (Evidência de Funcionamento)
Requisição: GET http://localhost:3000/cep/20540004

Resposta (Grajaú - Rio de Janeiro):

JSON
{
  "cep": "20540-004",
  "logradouro": "Rua Barão de Mesquita",
  "complemento": "de 834 a 1052 - lado par",
  "bairro": "Grajaú",
  "localidade": "Rio de Janeiro",
  "uf": "RJ",
  "ibge": "3304557",
  "ddd": "21"
}
Desenvolvedor: Arthur Lopes de Paiva Hanquier

Disciplina: Desenvolvimento Back-end - Práticas 5 e 6