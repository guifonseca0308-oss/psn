# 🎮 PlayStation Store Brasil

Um site fan-made inspirado na PlayStation Network / PlayStation Store, com visual moderno e experiência premium de navegação.

---

## ✅ Funcionalidades Implementadas

### 🏠 Página Inicial
- **Hero Slider automático** com 7 jogos em destaque, avança a cada 5 segundos
- **Seções horizontais por categoria**: Em Destaque, Lançamentos, Promoções, PS5, PS Plus
- **Banner PS Plus** com os 3 planos e preços

### 🎮 Catálogo de Jogos
- **40+ jogos** com dados completos (título, capa, preço, avaliação, gênero, etc.)
- **Busca em tempo real** com debounce por título, gênero, desenvolvedor e tags
- **Filtros** por plataforma, gênero, ordenação e "somente promoções"
- **Visualização em grid ou lista**
- **Paginação** com 20 jogos por página

### 🏷️ Promoções
- Página dedicada a jogos com desconto
- **Contador regressivo** em tempo real (dias, horas, minutos, segundos)

### 👑 PlayStation Plus
- Página com os 3 planos: Essential, Extra e Premium
- Preços e benefícios de cada plano
- Catálogo de jogos incluídos

### 📋 Modal de Detalhes
- Capa, banner, plataformas, avaliação em estrelas
- Preço original e com desconto
- Botão para adicionar ao carrinho
- Tags e informações do jogo

### 🛒 Carrinho
- Painel lateral deslizante
- Adicionar/remover jogos
- Total calculado automaticamente
- Finalizar compra com feedback

### ❤️ Lista de Desejos
- Painel lateral deslizante
- Salvar/remover jogos
- Contador no ícone da navbar

### 🔔 Notificações Toast
- Feedback visual para todas as ações do usuário

### 📱 Responsividade
- Layout adaptado para mobile, tablet e desktop
- Menu hambúrguer para dispositivos móveis

---

## 🗂 Estrutura de Arquivos

```
/
├── index.html         # Página principal
├── css/
│   └── style.css      # Estilos completos (dark theme PlayStation)
├── js/
│   ├── games.js       # Banco de dados de 40+ jogos
│   └── main.js        # Toda lógica JavaScript
└── README.md
```

---

## 🎯 Categorias Disponíveis

| Seção | Rota | Descrição |
|-------|------|-----------|
| Início | `home` | Hero slider + destaques |
| Todos os Jogos | `all` | Catálogo completo |
| PS5 | `ps5` | Jogos para PS5 |
| PS4 | `ps4` | Jogos para PS4 |
| PS Plus | `psplus` | Planos e jogos incluídos |
| Ação | `action` | Jogos de ação |
| RPG | `rpg` | RPGs |
| Esportes | `sports` | Jogos esportivos |
| Aventura | `adventure` | Aventuras |
| Shooter | `shooter` | Shooters |
| Corrida | `racing` | Jogos de corrida |
| Promoções | `deals` | Jogos em desconto |

---

## 🎨 Design

- **Tema**: Dark (escuro premium)
- **Cores principais**: Azul PlayStation `#0070d1`, Dourado PS Plus `#f7c94b`
- **Fonte**: Inter (Google Fonts)
- **Ícones**: Font Awesome 6.4.0

---

## 🚀 Como Usar

1. Abra `index.html` no navegador
2. Navegue pelo menu superior ou sub-menu de categorias
3. Use a busca para encontrar jogos específicos
4. Clique em qualquer jogo para ver detalhes
5. Adicione ao carrinho ou lista de desejos

---

## ⚠️ Aviso Legal

Projeto **educacional/demonstrativo** — não afiliado à Sony Interactive Entertainment. Todos os direitos das marcas PlayStation, PS5, PS4 e PS Plus pertencem à Sony Interactive Entertainment LLC.
