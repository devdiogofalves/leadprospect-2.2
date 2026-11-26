# LeadsProspect 2.2

Versão consolidada do **LeadsProspect** (Supabase self-hosted + Evolution API + PWA) com a
**plataforma própria de consulta de CNPJ** (`consulta.contatte.com.br`) e
**enriquecimento automático dos contatos**.

## Destaques da 2.2

- **Enriquecimento automático** dos leads (1 por minuto):
  1. localiza o **CNPJ pelo nome da empresa** na base da Receita (74,3 milhões);
  2. preenche **sócios, porte, natureza jurídica, telefone e e-mail**;
  3. **confirma o WhatsApp** na Evolution e mostra o número;
  4. se não houver correspondente, **deixa em branco** (nada é inventado).
- **Plataforma de consulta CNPJ** isolada (domínio próprio), com busca por nome, sócio,
  UF, município, CNAE e situação, exportação CSV/Excel e layout responsivo.
- **RLS multi-tenant**, constraints corretas, e-mails em pt-BR (recuperação de senha),
  workers agendados, PWA instalável, IA (OpenAI/Gemini) com RAG.

## Requisitos

- VPS Ubuntu 22.04+ (mínimo 8 vCPU / 8 GB RAM para a base de CNPJ; 362 GB livres recomendados)
- Domínio apontado para o IP (A)
- Portas 80/443 livres

## Instalação

```bash
git clone https://github.com/devdiogofalves/leadprospect-2.2.git
cd leadprospect-2.2
DOMAIN=seu.dominio.com.br bash install-v2.sh
```

## Estrutura

```
install-v2.sh              # instalador principal
pos-install.sh             # pós-instalação (admin, workers)
supabase/
  docker-compose.yml       # stack completa (+ templates-server + cnpj-api)
  .env.example
  migrations/              # 001..008
  functions/               # 111 edge functions
  templates/               # e-mails pt-BR
frontend/                  # src + dist (PWA)
cnpj-platform/             # API de consulta CNPJ (DuckDB + base da Receita)
  api_lite.py
  static/                  # interface web responsiva
  scripts/build_index.py   # gera os índices Parquet a partir dos shards
  scripts/build_sqlite_duck.py
evolution/                 # .env da Evolution API
scripts/                   # worker-tick.sh, apply-smtp.sh
```

## Plataforma de consulta CNPJ

1. Baixe a base consolidada:
   `https://file.opencnpj.org/releases/receita/data.zip`
2. Extraia os shards `*.ndjson` para `cnpj-platform/shards/`
3. Gere os índices:
   `python3 scripts/build_index.py`
4. Suba o container e aponte `https://consulta.suaempresa.com.br` para ele.

## Enriquecimento

- Worker automático (pg_cron, a cada minuto) processa 1 lead sem CNPJ.
- No painel, o botão **“Enriquecer”** (em *Leads Enriquecidos*) faz a consulta sob demanda.
- Tentativas sem correspondente são registradas (`cnpj_busca_tentada_em`) para não repetir.

## Atualizações

- Frontend: reconstrua `frontend/dist` e publique em `/var/www/leadsbooster`.
- Funções: copie as pastas para `supabase/functions/` e recrie `supabase-edge-functions`.


## v2.2 — novidades

- Suporte: chat em tempo real, anexos e **exclusão de conversa** no `/admin`
- Página **Alterar senha** com opção **Manter logado** no menu Conta
- **Handoff para humano**: detecção ampliada + notificação no grupo WhatsApp (`handoff_group_jid`)
- **Anti-ban**: delays gaussianos 10–30 min, janela comercial, proxy, warm-up, áudio
- **Enfileiramento de enriquecidos** com WhatsApp confirmado (`enfileirar-enriquecidos`)
- Login próprio para `consulta.contatte.com.br` (admin cadastra usuários/senhas)
- Menu por plano (`009_planos_menu.sql`) e configuração de suporte (`010_support_attachments.sql`)

### Configuração inicial do handoff
```sql
UPDATE public.dispatch_settings
SET handoff_group_jid = '120363...@g.us'
WHERE user_id = '<uuid do usuario>';
```
