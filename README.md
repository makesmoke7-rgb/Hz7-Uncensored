# Hz7 Uncensored — Image Studio

Aplicação web inicial para geração de imagens com IA. Interface responsiva em Next.js, React e TypeScript, com tema preto e roxo.

## Requisitos

- Node.js 20.9 ou superior
- npm
- Um provedor de geração de imagens com endpoint compatível com o formato Images API (`POST` com `prompt`, opcionalmente `model`, e resposta `data[0].url` ou `data[0].b64_json`).

## Instalação

```bash
npm install
cp .env.example .env.local
```

Edite `.env.local` e configure:

```env
IMAGE_PROVIDER_URL=https://seu-provedor/v1/images/generations
IMAGE_PROVIDER_TOKEN=sua_chave_secreta
IMAGE_MODEL=nome-do-modelo
```

A URL e o formato exato dependem do provedor escolhido. A chave fica no servidor e não deve ser colocada em variáveis `NEXT_PUBLIC_*`, no frontend ou no GitHub.

## Executar

```bash
npm run dev
```

Abra http://localhost:3000.

## Publicar

O projeto pode ser publicado em plataformas que suportem Next.js. Configure as três variáveis de ambiente no painel da hospedagem antes de publicar.

## Segurança e limites

Este starter não remove as políticas do provedor. O endpoint inclui uma verificação básica para bloquear pedidos sexualizados envolvendo menores, mas uma expressão regular não é um sistema completo de moderação. Antes de abrir o serviço ao público, implemente moderação robusta no servidor, limites de uso, autenticação, proteção contra abuso e termos de uso. Não use o serviço para criar conteúdo sexual envolvendo menores, imagens íntimas sem consentimento ou conteúdo que facilite violência real.

## Estrutura

```text
app/
  api/generate/route.ts
  globals.css
  layout.tsx
  page.tsx
.env.example
```

## Importante

O projeto é um ponto de partida funcional de interface e integração. A geração real só funciona depois de configurar um provedor compatível. O campo `IMAGE_PROVIDER_URL` precisa corresponder ao formato de API documentado pelo seu provedor.
