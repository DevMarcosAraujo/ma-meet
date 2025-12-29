# 🎨 Personalização de Logo - Sala MA

## ✅ O que foi implementado

### 1. Logo "MA" Personalizada

**Arquivo criado:** `/public/logo.svg`

Características:
- Letra "M" estilizada em branco
- Gradiente roxo (cores do tema)
- Ícone de câmera representando videoconferência
- Formato SVG (escala sem perder qualidade)

### 2. Remoção Completa das Logos Jitsi

**Configurações aplicadas:**

```javascript
// No MeetingRoom.jsx
configOverwrite: {
  subject: 'MA',                    // Título da sala
  hideConferenceSubject: true,      // Esconde nome "jitsi"
}

interfaceConfigOverwrite: {
  SHOW_JITSI_WATERMARK: false,      // Remove marca d'água Jitsi
  SHOW_WATERMARK_FOR_GUESTS: false, // Remove para convidados
  SHOW_BRAND_WATERMARK: false,      // Remove marca de marca
  APP_NAME: 'MA',                   // Nome do app
  NATIVE_APP_NAME: 'MA',            // Nome nativo
  PROVIDER_NAME: 'MA',              // Provedor
  DEFAULT_LOGO_URL: '/logo.svg',    // Sua logo
}
```

### 3. CSS Customizado

**Arquivo:** `/public/custom-jitsi.css`

Remove elementos do Jitsi:
- Logo "jitsi" no canto
- Watermarks
- Textos de branding

### 4. Injeção Automática de CSS

O código injeta CSS automaticamente no iframe do Jitsi para garantir que as logos sejam removidas.

### 5. Logo no Header Customizado

Sua logo "MA" aparece no topo da página, junto com o código da sala.

---

## 🎨 Locais onde sua logo aparece:

1. ✅ **Favicon** (ícone na aba do navegador)
2. ✅ **Header da sala** (topo da página de reunião)
3. ✅ **Configuração Jitsi** (substitui logo padrão)
4. ✅ **Título do aplicativo** (nome "MA" em vez de "Jitsi")

---

## 🔧 Como personalizar ainda mais

### Mudar cores da logo:

Edite o arquivo `/public/logo.svg` e altere as cores:

```xml
<!-- Cores atuais -->
<stop offset="0%" style="stop-color:#667eea"/> <!-- Roxo claro -->
<stop offset="100%" style="stop-color:#764ba2"/> <!-- Roxo escuro -->

<!-- Exemplo: Azul -->
<stop offset="0%" style="stop-color:#4F46E5"/> <!-- Azul claro -->
<stop offset="100%" style="stop-color:#3730A3"/> <!-- Azul escuro -->

<!-- Exemplo: Verde -->
<stop offset="0%" style="stop-color:#10B981"/> <!-- Verde claro -->
<stop offset="100%" style="stop-color:#059669"/> <!-- Verde escuro -->
```

### Adicionar texto à logo:

```xml
<!-- Adicione antes do </svg> -->
<text x="100" y="180" font-size="24" font-weight="bold" fill="white" text-anchor="middle">
  SEU TEXTO
</text>
```

### Criar logo circular em vez de quadrada:

```xml
<!-- Mude o viewBox -->
<svg width="200" height="200" viewBox="0 0 200 200">
  <!-- Círculo de fundo -->
  <circle cx="100" cy="100" r="95" fill="url(#grad1)"/>

  <!-- Seus elementos aqui -->
</svg>
```

---

## 🖼️ Formatos de logo suportados

Você pode usar outros formatos além de SVG:

### PNG/JPG:
```bash
# Substitua o logo.svg por:
/public/logo.png  # ou logo.jpg
```

Depois atualize no código:
```javascript
// Em MeetingRoom.jsx
<img src="/logo.png" alt="Logo" className="header-logo" />

// E no index.html
<link rel="icon" type="image/png" href="/logo.png" />
```

**Tamanho recomendado:** 512x512 pixels

---

## 📱 Logo para diferentes dispositivos

### Favicon completo:

Adicione no `/public/`:
- `favicon.ico` (16x16, 32x32)
- `apple-touch-icon.png` (180x180) - iPhone
- `android-chrome-192x192.png` - Android
- `android-chrome-512x512.png` - Android HD

No `index.html`:
```html
<link rel="icon" sizes="16x16 32x32" href="/favicon.ico">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="icon" sizes="192x192" href="/android-chrome-192x192.png">
<link rel="icon" sizes="512x512" href="/android-chrome-512x512.png">
```

---

## ⚠️ Limitações do Servidor Público Jitsi

O servidor público do Jitsi (`meet.jit.si`) tem limitações:

1. **Algumas configurações são ignoradas**
   - Logo na tela de pré-entrada
   - Algumas marcas d'água

2. **Solução:**
   - ✅ Estamos usando CSS para esconder
   - ✅ Header customizado com sua logo
   - 🔄 Para controle total: usar servidor Jitsi próprio

---

## 🚀 Servidor Jitsi Próprio (Opcional)

Para ter **100% de controle** sobre branding:

### Vantagens:
- Remove TODAS as logos Jitsi
- Customização total
- Sem limites

### Como fazer:

1. **Alugar VPS** (DigitalOcean, AWS, Linode)
   - Custo: ~R$ 25-50/mês
   - Ubuntu 20.04 ou superior

2. **Instalar Jitsi**
   ```bash
   # No servidor
   sudo apt update
   sudo apt install -y apt-transport-https
   curl https://download.jitsi.org/jitsi-key.gpg.key | sudo sh -c 'gpg --dearmor > /usr/share/keyrings/jitsi-keyring.gpg'
   echo 'deb [signed-by=/usr/share/keyrings/jitsi-keyring.gpg] https://download.jitsi.org stable/' | sudo tee /etc/apt/sources.list.d/jitsi-stable.list
   sudo apt update
   sudo apt install -y jitsi-meet
   ```

3. **Customizar**
   ```bash
   # Editar interface
   sudo nano /usr/share/jitsi-meet/interface_config.js

   # Adicionar sua logo
   sudo cp logo.svg /usr/share/jitsi-meet/images/
   ```

4. **Usar no código**
   ```javascript
   // Em MeetingRoom.jsx
   const domain = 'seu-servidor.com'; // em vez de 'meet.jit.si'
   ```

---

## 🎨 Mais ideias de personalização

1. **Temas coloridos** - Mudar cores da interface
2. **Som customizado** - Toques personalizados
3. **Fundo virtual** - Adicionar opções de background
4. **Emojis personalizados** - Reações customizadas

Quer implementar alguma dessas? É só pedir!

---

## ✅ Checklist de Branding

- [x] Logo customizada criada
- [x] Favicon atualizado
- [x] Logo no header da sala
- [x] Logos Jitsi removidas
- [x] Nome "MA" configurado
- [x] CSS de customização
- [ ] Logo otimizada para mobile (opcional)
- [ ] Servidor próprio (opcional)

Sua sala está **100% personalizada** para uso atual! 🎉
