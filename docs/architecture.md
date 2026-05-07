# Wilson Ecommerce — Arquitectura

## Visão Geral

```
Frontend (Lovable/React + Tailwind)
    ↓ HTTPS/REST
Supabase API Gateway (autenticação, RLS, rate limiting)
    ↓
┌──────────────┬────────────────┬──────────────┬─────────────────┐
│ Auth Service │  Produtos API  │  Pedidos API │  Pagamentos API │
│ JWT/Sessions │  CRUD/Filtros  │  Checkout    │  Multicaixa/BFA │
└──────────────┴────────────────┴──────────────┴─────────────────┘
    ↓
PostgreSQL (Supabase) — Base de dados principal
    ↓
┌──────────────────────────────────────┐
│ Tabelas principais:                  │
│ user_profiles · brands · categories  │
│ products · stock_movements · reviews │
│ orders · order_items · payments      │
│ wishlists · coupons · blog_posts     │
└──────────────────────────────────────┘
```

## Supabase Project

| Campo | Valor |
|---|---|
| **Project ID** | `gfbykutcliwazsjlqtlq` |
| **URL** | `https://gfbykutcliwazsjlqtlq.supabase.co` |
| **Region** | eu-west-1 (Ireland) |
| **DB Version** | PostgreSQL 17 |

## Serviços Frontend

| Ficheiro | Descrição |
|---|---|
| `src/lib/supabase.ts` | Cliente Supabase + tipos TypeScript |
| `src/services/auth.ts` | Autenticação (signUp, signIn, profile) |
| `src/services/products.ts` | Catálogo (produtos, categorias, marcas, blog) |
| `src/services/orders.ts` | Checkout, pedidos, cupões, wishlist |
| `src/services/admin.ts` | Painel Admin (KPIs, stock, relatórios) |
| `src/hooks/useAuth.tsx` | Context React de autenticação global |
| `src/hooks/useProducts.ts` | Hooks React Query para produtos |

## Fluxo do Checkout

```
Cliente selecciona produtos (carrinho)
    → Introduz dados pessoais + endereço
    → Escolhe método de pagamento (Multicaixa/BFA/BAI/BIC/TPA)
    → createOrder() → PostgreSQL
        → order criada com número WE-YYMMDD-XXXXX
        → order_items inseridos
        → payment record criado (status: pendente)
        → stock decrementado atomicamente
    → Cliente recebe confirmação
    → Admin actualiza status no Painel
```

## Segurança (RLS)

- Cada tabela tem Row Level Security activado
- `user_profiles`: só o próprio + admin
- `orders`: só o dono do pedido + admin
- `products`: leitura pública (activos), escrita só admin
- `wishlists`: só o próprio utilizador
- `admin`: role `admin` ou `super_admin` para gestão total

## Base de Dados — Tabelas

| Tabela | RLS | Descrição |
|---|---|---|
| `user_profiles` | ✅ | Perfis de utilizadores |
| `addresses` | ✅ | Endereços de entrega |
| `brands` | ✅ | Marcas de produtos |
| `categories` | ✅ | Categorias |
| `products` | ✅ | Catálogo completo |
| `stock_movements` | ✅ | Histórico de stock |
| `reviews` | ✅ | Avaliações |
| `wishlists` | ✅ | Lista de desejos |
| `coupons` | ✅ | Cupões de desconto |
| `orders` | ✅ | Pedidos |
| `order_items` | ✅ | Linhas de pedido |
| `payments` | ✅ | Pagamentos |
| `order_status_history` | ✅ | Histórico de status |
| `shop_notifications` | ✅ | Notificações |
| `blog_posts` | ✅ | Artigos do blog |
| `ecommerce_audit_log` | ✅ | Log de auditoria |

## RPCs Disponíveis

| Função | Descrição |
|---|---|
| `decrement_stock(product_id, qty)` | Decrementar stock atomicamente |
| `get_dashboard_kpis()` | KPIs do painel admin |
| `get_monthly_sales(months)` | Vendas mensais para gráfico |
| `get_top_products(limit)` | Top produtos mais vendidos |
