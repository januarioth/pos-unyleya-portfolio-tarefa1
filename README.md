# 🚀 Cartão de Visitas - Vue.js

Uma aplicação web moderna e interativa que funciona como um cartão de visitas profissional, desenvolvida com Vue.js 3.

## ✨ Características

- **Interface Moderna**: Design glassmorphism com gradientes elegantes
- **Tema Escuro/Claro**: Alternância dinâmica entre temas
- **Totalmente Responsivo**: Adaptável para desktop, tablet e mobile
- **Animações Suaves**: Transições e efeitos visuais atraentes
- **Vue.js 3**: Utilizando Composition API para melhor performance
- **Sem Build**: Funciona diretamente no navegador

## 🛠️ Tecnologias Utilizadas

- **Vue.js 3** - Framework JavaScript reativo
- **CSS3** - Estilização avançada com Grid, Flexbox e animações
- **HTML5** - Estrutura semântica moderna
- **JavaScript ES6+** - Funcionalidades modernas

## 📁 Estrutura do Projeto

```
cartao-visitas-vue/
├── index.html              # Página principal
├── assets/
│   ├── css/
│   │   └── style.css       # Estilos da aplicação
│   └── js/
│       └── main.js         # Lógica Vue.js
├── package.json            # Configurações do projeto
└── README.md              # Documentação
```

## 🚀 Como Executar

### Opção 1: Servidor Local Simples
```bash
# Navegue até a pasta do projeto
cd cartao-visitas-vue

# Inicie um servidor HTTP simples
# Python 3
python -m http.server 8000

# Ou Python 2
python -m SimpleHTTPServer 8000

# Acesse http://localhost:8000
```

### Opção 2: Live Server (Recomendado para desenvolvimento)
```bash
# Instale o live-server globalmente
npm install -g live-server

# Execute na pasta do projeto
live-server --port=3000

# Acesse http://localhost:3000
```

### Opção 3: Abrir Diretamente
```bash
# Simplesmente abra o arquivo index.html no navegador
# (Algumas funcionalidades podem não funcionar devido às políticas CORS)
```

## 🎨 Personalização

Para personalizar o cartão de visitas com suas informações:

### 1. Informações Pessoais
Edite o arquivo `assets/js/main.js` e modifique:

```javascript
const personalInfo = ref({
    name: 'Seu Nome',
    title: 'Seu Título Profissional',
    about: 'Sua descrição...',
    goals: 'Seus objetivos...'
});
```

### 2. Habilidades
Adicione ou modifique suas habilidades:

```javascript
const skills = ref([
    { name: 'Sua Habilidade', level: 85 }, // level: 0-100
    // ... outras habilidades
]);
```

### 3. Projetos
Atualize seu portfólio:

```javascript
const projects = ref([
    {
        name: 'Nome do Projeto',
        description: 'Descrição do projeto...',
        technologies: ['Tech1', 'Tech2', 'Tech3']
    },
    // ... outros projetos
]);
```

### 4. Contatos e Redes Sociais
```javascript
const contactInfo = ref([
    { type: 'Email', value: 'seu@email.com', icon: '📧' },
    // ... outros contatos
]);

const socialMedia = ref([
    { platform: 'LinkedIn', handle: '/in/seu-