# Variáveis de ambiente (Vercel · projeto `foco-em-dados2`)

O domínio `focoemdados.com.br` aponta para este projeto. Toda função em `api/` roda
como função serverless empacotada em **ESM**: a Vercel ignora arquivos começando com
underscore, então `import './_lib'` quebra a função com erro 500 no ar. Cada arquivo de
`api/` precisa ser **autossuficiente** (import dinâmico do Stripe e do Firebase dentro do
próprio arquivo).

## Necessárias em Production

| Variável | O que é | Onde obter |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | Chave secreta da Stripe (aceita `sk_` ou restrita `rk_`) | Stripe Dashboard → Developers → API keys |
| `STRIPE_BI_PRO_PRICE_ID` | Preço recorrente do plano PRO do motor de BI (R$ 29,90/mês) | Stripe → Products → preço `price_…` |
| `STRIPE_WEBHOOK_SECRET` | Segredo do endpoint que confirma pagamentos | Stripe → Developers → Webhooks → endpoint `/api/webhooks/stripe` |
| `FIREBASE_SERVICE_ACCOUNT` | JSON da conta de serviço do Firebase Admin, em uma linha | Firebase → Configurações do projeto → Contas de serviço → Gerar nova chave privada |
| `FIREBASE_PROJECT_ID` | Opcional. Sem ela, o código usa o `project_id` do JSON ou `appcuidador-23628` | — |

Sem `STRIPE_SECRET_KEY` o checkout responde `gateway_ready` e a vitrine mostra o aviso
pedindo contato por WhatsApp: nada quebra, mas nada cobra. Sem `FIREBASE_SERVICE_ACCOUNT`
o webhook confirma o evento e **não grava** o pedido: o pagamento aparece só no painel da
Stripe.

## Endpoint de webhook ativo

`we_1UlcNkFP2uFvAXtTLknUt0ZE` → `https://focoemdados.com.br/api/webhooks/stripe`, ao vivo,
com 7 eventos (`checkout.session.completed`, `customer.subscription.*`, `invoice.paid`,
`invoice.payment_failed`, `payment_intent.succeeded`). O segredo desse endpoint é o valor de
`STRIPE_WEBHOOK_SECRET`.

O segredo do webhook **não aparece mais depois de criar** o endpoint no painel. Quando ele se
perde, o caminho é criar um endpoint novo (a resposta de criação devolve o `whsec_...` uma vez)
e atualizar a variável — nunca reaproveitar um valor de teste. Depois da troca, apague o endpoint
velho: dois endpoints na mesma URL entregam cada evento duas vezes e o antigo passa a falstrar.

Para testar a assinatura sem esperar um pagamento, assine um payload com o segredo em posse
(`t=<unix>.<payload>`, HMAC-SHA256) e poste no endpoint. Se der 400, olhe os `bytes=` no log da
função: bytes iguais ao payload = segredo errado; bytes `0` = corpo consumido antes da leitura.

## Regras que já pegaram

- O endpoint do webhook na Stripe precisa do **caminho completo**
  `https://focoemdados.com.br/api/webhooks/stripe`. Cadastrar só a raiz do domínio nunca
  entrega nenhum evento.
- Mudar uma variável de ambiente não afeta o deploy em pé. É preciso um novo deploy
  (um `git push` na `main` já resolve; o redeploy manual pelo painel pede o código de
  verificação em duas etapas da conta).
- Antes de publicar, confirme as variáveis em **Production** na página Environment
  Variables do projeto.

## Como conferir depois do deploy

```
GET https://focoemdados.com.br/api/diag
```

Retorna apenas booleanos e o resultado de uma leitura de 1 documento em `orders`:

```json
{
  "env": { "stripe": true, "firebaseServiceAccount": true, "firebaseProjectId": false },
  "firebase": { "ok": true, "docs": 1 }
}
```

`firebase.ok` com `erro` de `Cannot find module 'firebase-admin/…'` significa que a
dependência não entrou no pacote da função: nesse caso fixe a versão em `dependencies` e
redéplice. O teste real de gravação é uma assinatura concluída, que grava em `orders` e
`subscriptions` via `api/webhooks/stripe.ts`.
