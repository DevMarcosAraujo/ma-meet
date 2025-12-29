# Sala de Reunião com Jitsi Meet

Aplicação web de videoconferência profissional usando React e Jitsi Meet.

## Recursos

- Videoconferência HD
- Áudio de alta qualidade
- Compartilhamento de tela
- Chat em tempo real
- Sistema de autenticação (Login/Registro)
- Códigos de acesso para reuniões
- Interface profissional e responsiva

## Como usar

### Instalação

```bash
npm install
```

### Executar em desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

### Build para produção

```bash
npm run build
```

## Fluxo de uso

1. **Registro/Login**: Crie uma conta ou faça login
2. **Criar reunião**: Clique em "Nova Reunião" para criar uma sala instantânea
3. **Entrar em reunião**: Digite o código de acesso de uma reunião existente
4. **Compartilhar**: Copie o código da sala e compartilhe com os participantes

## Tecnologias

- React 18
- React Router DOM
- Jitsi Meet API
- Vite
- CSS3 (Design responsivo)

## Estrutura do projeto

```
src/
├── components/
│   └── ProtectedRoute.jsx    # Proteção de rotas autenticadas
├── contexts/
│   └── AuthContext.jsx        # Context de autenticação
├── pages/
│   ├── Login.jsx              # Página de login
│   ├── Register.jsx           # Página de registro
│   ├── JoinMeeting.jsx        # Página para criar/entrar em reuniões
│   └── MeetingRoom.jsx        # Sala de reunião com Jitsi
└── App.jsx                    # Configuração de rotas
```

## Funcionalidades

### Autenticação
- Sistema de registro com validação
- Login com email e senha
- Armazenamento local (localStorage)
- Rotas protegidas

### Reuniões
- Criação instantânea de salas
- Código de acesso único por reunião
- Interface Jitsi completa integrada
- Copiar código da sala
- Sair da reunião

## Observações

- Os dados de usuário são armazenados localmente no navegador (localStorage)
- As reuniões utilizam o servidor público do Jitsi Meet (meet.jit.si)
- Para uso em produção, considere implementar um backend real e servidor Jitsi próprio
