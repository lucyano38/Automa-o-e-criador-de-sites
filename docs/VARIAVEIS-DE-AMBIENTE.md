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
