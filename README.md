# Merlin AI — Challenge Leroy Merlin 2026 (FIAP)

MVP funcional desenvolvido para o **Challenge 2026 — 2º Ano de Engenharia de Software (FIAP)** em parceria com a **Leroy Merlin**.

🔗 **Deploy (Vercel):** [https://merlin-ai-virid.vercel.app](https://merlin-ai-virid.vercel.app)

---

## Módulos Integrados

Todos os módulos compartilham o mesmo catálogo (`src/lib/catalog.ts`) e a mesma lista de compras persistente (`src/lib/useShoppingList.ts`):

1. **Assistente de Projetos (`/assistente`)**: O cliente descreve o problema em linguagem natural e recebe o diagnóstico, passo a passo do reparo e os produtos necessários.
2. **Busca por Imagem (`/busca`)**: Reconhecimento visual de peças sem código de barras via Google Gemini Vision (com amostras prontas para demonstração), exibindo corredor, prateleira e disponibilidade.
3. **Rota na Loja (`/rota`)**: Ordena a lista de compras pelo percurso mais curto entre a entrada e os caixas na planta interativa da loja, avisando previamente se algum item estiver em falta na gôndola.
4. **Perfil do Cliente — KYC (`/kyc`)**: Identifica o projeto de reforma em andamento a partir do histórico de compras e recomenda os itens da próxima etapa da obra.
5. **Estoque por Câmera (`/estoque`)**: Painel de monitoramento de gôndolas via Visão Computacional (YOLO), com alertas em tempo real e envio de pedidos de reposição ao ERP.
6. **Sobre o Projeto (`/sobre`)**: Documentação executiva da arquitetura do MVP.

---

## Como Executar Localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000` no navegador.
