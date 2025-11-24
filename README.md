# 📱 Pokedex App — React Native

Uma Pokédex completa construída em React Native (Expo) com:

- 🧭 Navegação com Expo Router
- 🔍 Busca por nome ou ID
- 🔄 Paginação (infinite scroll) integrada à PokéAPI
- 📊 Tela detalhada do Pokémon
- ⚡ Cadeia evolutiva real (com recursão)
- 🖼️ Sprites carregados dinamicamente
- 🎨 UI responsiva e modal de detalhes
- 🔗 Consumo de múltiplos endpoints da PokéAPI

Este projeto foi desenvolvido como estudo prático para consolidar conceitos de:

- Componentização
- Hooks (useState, useEffect)
- Requisições assíncronas
- Paginação real
- Renderização condicional
- Tratamento de estados complexos
- Organização de pastas
- Boas práticas no React Native

# 🚀 Funcionalidades

### 🔎 Pesquisa com fallback inteligente

- Digite o nome ou ID de um Pokémon
- Filtra instantaneamente os pokémon carregados
- Se não existir localmente, oferece botão para buscar direto na API

### 🔄 Paginação com infinite scroll

- Carrega apenas 20 por vez (limit/offset)
- Ao chegar perto do fim da lista busca mais
- Evita requisições duplicadas com isLoadingMore e hasMore

### 📈 Tela detalhada com modal

- Dados completos do Pokémon selecionado
- Peso, altura, sprite oficial

### 🧬 Cadeia evolutiva real

Busca:

     /pokemon/:name
     /pokemon-species/:id
     /evolution-chain/:id

Percorre árvores evolutivas com recursão

Carrega automaticamente sprite de cada evolução

### 🎲 “Conheça um Pokémon!”

Botão que abre um pokémon aleatório da lista carregada

## 🛠️ Tecnologias utilizadas

- React Native
- TypeScript
- Expo Router
- PokéAPI
- react-native-modal
- phosphor-react-native (ícones)

## 📂 Estrutura de pastas

```bash
app/
index.tsx
\_layout.tsx
pokemon/
[id].tsx

src/
services/
api.ts
types/
pokemon.ts

assets/
pokemon/
bulbasaur.png
```

## 🔧 Instalação e execução

```bash

1. Clone o repositório
   git clone https://github.com/seuuser/pokedex-app.git
   cd pokedex-app

2. Instale as dependências
   npm install

3. Execute o projeto
   npx expo start

Aponte a câmera do celular com o app do Expo Go.
```

## 📸 Screenshots

## 🧠 Aprendizados principais

- Como estruturar projetos React Native com Expo Router
- Como trabalhar com múltiplas requisições encadeadas
- Recursão para navegar em estruturas complexas da PokéAPI
- Paginação usando limit/offset real
- Controle manual de estado com isLoadingMore, hasMore, isModalVisible, etc.
- Componentização e renderização condicional de listas
- Consumo de APIs com dados aninhados

## 📌 Próximos passos (roadmap)

- 🔖 Adicionar sistema de favoritos com AsyncStorage
- ⭐ Tema claro/escuro
- 🌓 Exibir detalhes avançados (tipos, stats e habilidades)
- 🧩 Criar componente <PokemonCard /> dedicado
- 📱 Melhorar animações e transições do modal
- 🌐 Criar backend próprio opcional para cache/sincronização
