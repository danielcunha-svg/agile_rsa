# 🚀 AGILE RH - Instagram & LinkedIn Scheduler

Sistema automático de geração e publicação de posts sobre Mercado de Trabalho em Instagram e LinkedIn.

**Características:**
- ✅ 4 posts diários (09:00, 12:30, 15:00, 18:00)
- ✅ Conteúdo gerado inteligentemente com Claude AI
- ✅ Temas aleatórios e atuais sobre RH
- ✅ Copy estratégico para atrair candidatos + empresas
- ✅ Design Agile Brand System
- ✅ Publicação automática em Instagram + LinkedIn
- ✅ Roda 24/7 na nuvem (Railway)

---

## 🎯 O que você precisa ter pronto

### 1. **Buffer conectado**
- ✅ Instagram: Já está conectado
- ✅ LinkedIn: Já está conectado

### 2. **Credenciais necessárias**

Você vai precisar de 3 coisas:

#### A. API Key do Buffer
1. Acesse: https://publish.buffer.com/settings/api
2. Clique em "Create new key"
3. Copie a chave completa
4. Salve: `BUFFER_API_KEY`

#### B. Profile ID Instagram
- Já temos: `6a35f87138b5579345b55c0b`

#### C. Profile ID LinkedIn
1. Acesse: https://buffer.com
2. Vá em Channels
3. Clique em LinkedIn
4. Na URL, procure por um ID
5. Salve: `LINKEDIN_PROFILE_ID`

#### D. API Key Anthropic (Claude)
1. Acesse: https://console.anthropic.com
2. Clique em "API Keys"
3. Crie uma nova chave
4. Copie: `ANTHROPIC_API_KEY`

---

## ⚡ Deploy em 3 passos

### Opção A: Deploy Button (Recomendado - 1 clique)

[Clique aqui para fazer deploy automático](https://railway.app/new?templateUrl=https://github.com/seu-usuario/agile-rh-scheduler)

Depois:
1. Faça login no Railway
2. Preencha as 4 credenciais acima
3. Clique "Deploy"
4. **Pronto! Sistema roda sozinho**

### Opção B: Deploy Manual no Railway

1. **Crie conta no Railway:**
   - https://railway.app
   - Sign up

2. **Crie novo projeto:**
   - Clique "New Project"
   - Selecione "Deploy from GitHub"
   - (Ou upload manual do código)

3. **Configure variáveis de ambiente:**
   - Railway Dashboard → Settings → Variables
   - Adicione:
     ```
     BUFFER_API_KEY=sua_chave
     INSTAGRAM_PROFILE_ID=6a35f87138b5579345b55c0b
     LINKEDIN_PROFILE_ID=seu_id
     ANTHROPIC_API_KEY=sua_chave
     NODE_ENV=production
     ```

4. **Deploy:**
   - Railway vai detectar Procfile
   - Roda automaticamente
   - Pronto!

---

## 📊 Como funciona

```
Cada dia às:
  09:00 → Gera post + publica Instagram + LinkedIn
  12:30 → Gera post + publica Instagram + LinkedIn
  15:00 → Gera post + publica Instagram + LinkedIn
  18:00 → Gera post + publica Instagram + LinkedIn
```

### Fluxo:
1. **Gerador Claude** cria post sobre tema RH aleatório
2. **Buffer Publisher** publica em Instagram + LinkedIn
3. Posts saem automaticamente nos horários

---

## 🎨 O que cada post tem

**Estrutura:**
- Hook impactante (primeira linha)
- Insight/dado sobre RH
- Aplicação prática
- CTA (Chamada para ação)
- Hashtags relevantes

**Exemplo de tema:**
- "Tendências de remuneração 2026"
- "Como reter talento"
- "Importância da cultura"
- "Remote work pros/contras"
- "Skills mais procuradas"

**Copy é estratégico para:**
- ✅ Candidatos: desenvolvimento, carreira
- ✅ Empresas: retenção, cultura, resultados
- ✅ Mercado: insights e tendências

---

## 🔧 Troubleshooting

### Erro: "BUFFER_API_KEY não definida"
- Solução: Verifique se preencheu as variáveis de ambiente no Railway

### Posts não publicam
- Verificar se LinkedIn está conectado no Buffer
- Confirmar Profile IDs estão corretos
- Checar logs no Railway: `railway logs`

### Posts aparecem em fila mas não publicam
- Buffer pode estar validando conteúdo
- Aguarde 5-10 minutos
- Verifique em Buffer → Scheduled Posts

---

## 📈 Métricas

Depois de deploy, acesse:
- `https://seu-app.railway.app/stats` → Ver posts gerados
- `https://seu-app.railway.app/health` → Status do sistema

---

## 🚀 Próximos passos

1. ✅ Reunir 4 credenciais (Buffer API, Profile IDs, Anthropic)
2. ✅ Clicar Deploy Button (ou fazer deploy manual)
3. ✅ Aguardar sistema iniciar (2-3 min)
4. ✅ Verificar primeiro post nos canais (dentro de 30 min)
5. ✅ Sistema roda sozinho daí em diante!

---

## 💡 Personalizações (opcional)

Se quiser mudar temas ou ton de posts, edite em `post-generator.js`:

```javascript
const MARKET_THEMES = [
  "Seu tema aqui",
  "Outro tema",
  // ...
];
```

---

## 📞 Suporte

Se algo não funcionar:
1. Verifica as credenciais estão corretas
2. Acessa Railway Dashboard → Logs
3. Verifica Buffer → Scheduled Posts

---

**Feito com 💚 para AGILE RH**

Automatizando a presença digital no mercado de trabalho.
