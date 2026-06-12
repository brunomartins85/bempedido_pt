# BemPedido PT 🍽️

Sistema de gestão de mesas e pedidos (SPA) desenhado para alta velocidade e eficiência no salão. MVP inicial focado na operação fluida de garçons e staff.

## 🛠 Tech Stack
* **Backend:** Python, Django, Django Ninja, PostgreSQL
* **Frontend:** Vue.js, Tailwind CSS
* **Infraestrutura:** Docker (porque ninguém tem tempo para a desculpa do "na minha máquina funciona")

## 🏗 Arquitetura (Monorepo)
O repositório concentra todo o ecossistema do MVP:
* `/backend` - O motor da aplicação. API rápida e tipada, gerindo o estado das mesas, categorias e histórico de pedidos.
* `/frontend` - SPA reativa para os terminais do restaurante. Gestão de estado local para garantir que os pedidos são montados sem atrasos na interface.

## 🚀 Funcionalidades (MVP v1)
* **Mapa de Mesas Estratégico:** Separação visual e lógica entre Sala e Esplanada, mapeando a disposição física exata do restaurante.
* **Cardápio Dinâmico:** Busca em tempo real e agrupamento inteligente de itens (Bebidas, Entradas, Principais, Sobremesas).
* **Gestor de Pedidos:** "Carrinho" de itens por mesa, permitindo adição rápida, edição de quantidades e remoção, tudo na memória do dispositivo.
* **Checkout & Sincronização:** Consolidação do pedido final e submissão limpa para a base de dados central.

## ⚙️ Como Rodar o Projeto
*(Em breve: Instruções de setup do Docker-compose e comandos de inicialização)*