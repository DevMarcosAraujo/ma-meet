# 🚀 Como Publicar sua Sala de Reunião

## ✅ O que foi feito

- ✅ Logo personalizada criada (`/logo.svg`)
- ✅ Logos do Jitsi removidas
- ✅ Sua logo adicionada no header da sala
- ✅ Favicon atualizado

## 📦 Opções de Publicação

### Opção 1: Vercel (RECOMENDADO - GRÁTIS)

**Por que escolher:**
- ✅ 100% grátis
- ✅ HTTPS automático
- ✅ Deploy em 2 minutos
- ✅ Domínio grátis (.vercel.app)
- ✅ Atualizações automáticas

**Passo a passo:**

1. **Criar conta no Vercel**
   ```bash
   # Acesse: https://vercel.com
   # Faça login com GitHub, GitLab ou Email
   ```

2. **Instalar Vercel CLI**
   ```bash
   npm install -g vercel
   ```

3. **Fazer login**
   ```bash
   vercel login
   ```

4. **Publicar**
   ```bash
   # No diretório do projeto
   vercel

   # Responda:
   # - Set up and deploy? Y
   # - Which scope? (sua conta)
   # - Link to existing project? N
   # - Project name? sala-reuniao
   # - Directory? ./
   # - Override settings? N
   ```

5. **Pronto!**
   - Você receberá uma URL: `https://sala-reuniao-xyz.vercel.app`
   - Acesse e teste!

**Para atualizar no futuro:**
```bash
# Depois de fazer mudanças no código
vercel --prod
```

---

### Opção 2: Netlify (GRÁTIS)

**Passo a passo:**

1. **Criar conta**
   - Acesse: https://netlify.com
   - Faça login

2. **Instalar Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

3. **Build do projeto**
   ```bash
   npm run build
   ```

4. **Deploy**
   ```bash
   netlify deploy --prod

   # Quando perguntar o diretório, digite:
   # dist
   ```

5. **Pronto!**
   - URL: `https://seu-site.netlify.app`

---

### Opção 3: GitHub Pages (GRÁTIS)

**Passo a passo:**

1. **Criar repositório no GitHub**
   ```bash
   git init
   git add .
   git commit -m "Sala de reunião com Jitsi"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/sala-reuniao.git
   git push -u origin main
   ```

2. **Instalar gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

3. **Adicionar ao package.json**
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     },
     "homepage": "https://SEU_USUARIO.github.io/sala-reuniao"
   }
   ```

4. **Publicar**
   ```bash
   npm run deploy
   ```

5. **Configurar no GitHub**
   - Vá em: Repositório → Settings → Pages
   - Source: gh-pages branch
   - Save

---

### Opção 4: Servidor Próprio (VPS)

**Requisitos:**
- VPS (DigitalOcean, Linode, AWS, etc.)
- Domínio próprio (opcional)

**Passo a passo:**

1. **Build do projeto**
   ```bash
   npm run build
   ```

2. **Instalar servidor web (Nginx)**
   ```bash
   # No seu VPS
   sudo apt update
   sudo apt install nginx
   ```

3. **Enviar arquivos**
   ```bash
   # Do seu computador
   scp -r dist/* usuario@seu-servidor:/var/www/sala-reuniao
   ```

4. **Configurar Nginx**
   ```bash
   # No VPS, criar arquivo:
   sudo nano /etc/nginx/sites-available/sala-reuniao

   # Conteúdo:
   server {
       listen 80;
       server_name seu-dominio.com;
       root /var/www/sala-reuniao;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }

   # Ativar:
   sudo ln -s /etc/nginx/sites-available/sala-reuniao /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

5. **HTTPS com Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d seu-dominio.com
   ```

---

## 🌐 Domínio Personalizado

### Depois de publicar, você pode adicionar seu próprio domínio:

**Na Vercel:**
1. Vá em Project Settings → Domains
2. Adicione seu domínio
3. Configure DNS apontando para Vercel

**Na Netlify:**
1. Vá em Domain Settings
2. Add custom domain
3. Configure DNS

**Exemplo de DNS:**
```
Tipo: CNAME
Nome: sala (ou @)
Valor: seu-app.vercel.app
```

---

## 🔧 Configurações Importantes

### 1. Variáveis de Ambiente (se usar backend futuro)

Crie arquivo `.env.production`:
```env
VITE_API_URL=https://sua-api.com
VITE_JITSI_DOMAIN=meet.jit.si
```

### 2. Build otimizado

```bash
# Build com análise de tamanho
npm run build -- --report
```

### 3. SEO e Performance

Adicione ao `index.html`:
```html
<meta name="keywords" content="videoconferência, reunião online, jitsi">
<meta name="author" content="Seu Nome">
<link rel="canonical" href="https://seu-site.com">
```

---

## 📱 Testar em Produção

Depois de publicar:

1. **Teste básico:**
   - Abra o site
   - Faça login
   - Crie uma reunião
   - Teste câmera/microfone

2. **Teste com amigos:**
   - Compartilhe o código da sala
   - Teste chat e compartilhamento de tela

3. **Teste em dispositivos:**
   - Desktop
   - Mobile (Android/iOS)
   - Tablet

---

## 🎯 Minha Recomendação

**Para uso pessoal/profissional rápido:**
👉 **Use Vercel**

**Por quê:**
1. Deploy em 2 minutos
2. Atualizações automáticas
3. HTTPS grátis
4. 99.9% uptime
5. CDN global (rápido no mundo todo)
6. Zero configuração

**Comando único:**
```bash
npm install -g vercel
vercel
```

Pronto! Sua sala estará online.

---

## 🔐 Segurança

Após publicar:

1. **Remova dados de teste**
   - Limpe localStorage em produção
   - Use apenas em desenvolvimento

2. **Configure CORS** (se adicionar backend)

3. **Use HTTPS** (automático na Vercel/Netlify)

4. **Monitore acessos**
   - Vercel/Netlify fornecem analytics grátis

---

## 💰 Custos

| Plataforma | Custo | Limite |
|------------|-------|--------|
| Vercel | R$ 0 | 100 GB/mês tráfego |
| Netlify | R$ 0 | 100 GB/mês tráfego |
| GitHub Pages | R$ 0 | 1 GB espaço |
| VPS | ~R$ 20-50/mês | Ilimitado |

---

## 📞 Próximos Passos

Depois de publicar, você pode:

1. **Adicionar analytics**
   - Google Analytics
   - Vercel Analytics

2. **Melhorar SEO**
   - Sitemap
   - Meta tags
   - Open Graph

3. **Adicionar PWA**
   - Funcionar offline
   - Instalar no celular

4. **Backend próprio**
   - Salvar histórico de reuniões
   - Agendamentos
   - Autenticação real

---

## ❓ Precisa de Ajuda?

Se tiver dúvidas durante a publicação, me avise que eu ajudo!

**Quer que eu te ajude a publicar agora?** Posso guiar passo a passo!
