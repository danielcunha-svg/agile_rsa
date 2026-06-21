const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic();

// Brand System Agile
const AGILE_BRAND = {
  colors: {
    navy: "#1F4788",
    orange: "#FF6B35",
    gold: "#FFD700",
    light: "#F5F5F5",
    dark: "#1A1A1A",
  },
  typography: "DM Sans, DM Serif Display",
  tone: "Professional, strategic, humanized",
  audience: ["HR professionals", "Recruiters", "Businesses hiring", "Candidates"],
  cta: ["DM para saber mais", "Saiba mais na bio", "Conecte conosco", "Conheça nossa abordagem"],
};

// Temas variados sobre mercado de trabalho
const MARKET_THEMES = [
  "Tendências de remuneração em RH 2026",
  "Como reter talento em mercado competitivo",
  "Importância da cultura organizacional",
  "Recrutamento por competências vs experiência",
  "Remote work: desafios e oportunidades",
  "Upskilling e desenvolvimento profissional",
  "Diversidade e inclusão nas empresas",
  "Employee Experience como vantagem competitiva",
  "Liderança autêntica e resultados",
  "Métricas de RH que importam de verdade",
  "Employer branding: atraindo melhores candidatos",
  "Onboarding efetivo reduz turnover",
  "Compensação estratégica além do salário",
  "Mercado de trabalho futuro",
  "Skills mais procuradas em 2026",
  "Burnout: como a empresa contribui",
  "Feedback contínuo vs avaliações anuais",
  "Sucessão e retenção de liderança",
  "Tecnologia em RH: automação inteligente",
  "Salário emocional importa?",
];

// Personas: candidatos vs empresas
const PERSONAS = [
  { type: "candidate", focus: "desenvolvimento, carreira, oportunidades" },
  { type: "business", focus: "retenção, cultura, resultados" },
  { type: "mixed", focus: "mercado, insights, tendências" },
];

async function generatePost() {
  // Seleciona tema aleatório
  const theme = MARKET_THEMES[Math.floor(Math.random() * MARKET_THEMES.length)];
  const persona = PERSONAS[Math.floor(Math.random() * PERSONAS.length)];

  const prompt = `
Você é especialista em Recrutamento, RH e Mercado de Trabalho. Crie um post para Instagram/LinkedIn sobre:

TEMA: ${theme}
PERSONA: ${persona.type === "candidate" ? "Candidatos em busca de oportunidades" : persona.type === "business" ? "Empresas contratando" : "Mercado em geral"}

REQUISITOS:
1. Copy curto e impactante (máx 250 caracteres para Instagram, 600 para LinkedIn)
2. Tom: Professional mas humanizado, sem corporatês
3. Call-to-action: Convide para conectar ou conhecer a Agile
4. Hashtags relevantes: #RH #Recrutamento #MercadoDeTrabalho #AgileRH
5. Estrutura:
   - Hook (primeira linha impactante)
   - Insight ou dado do mercado
   - Aplicação prática
   - CTA

SAÍDA: Retorne APENAS em JSON:
{
  "platform": "instagram/linkedin",
  "title": "título do tema",
  "instagram_copy": "copy para instagram (até 250 chars)",
  "linkedin_copy": "copy para linkedin (até 600 chars)",
  "hashtags": ["#hashtag1", "#hashtag2"],
  "cta": "chamada para ação",
  "target_persona": "${persona.type}",
  "theme": "${theme}"
}

Responda APENAS com JSON, sem markdown ou explicações.
`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 500,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText = message.content[0].text;
    
    // Parse JSON da resposta
    const post = JSON.parse(responseText);
    
    return {
      ...post,
      brand: AGILE_BRAND,
      generatedAt: new Date().toISOString(),
      scheduledFor: getNextScheduleTime(),
    };
  } catch (error) {
    console.error("Erro ao gerar post:", error);
    throw error;
  }
}

function getNextScheduleTime() {
  const now = new Date();
  const schedules = [9, 12.5, 15, 18]; // 09:00, 12:30, 15:00, 18:00

  let nextSchedule = null;
  for (let hour of schedules) {
    const scheduledTime = new Date();
    const [h, m] = String(hour).split(".");
    scheduledTime.setHours(parseInt(h), (parseInt(m) || 0) * 6, 0, 0);

    if (scheduledTime > now) {
      nextSchedule = scheduledTime;
      break;
    }
  }

  // Se nenhum horário restante hoje, próximo é 09:00 amanhã
  if (!nextSchedule) {
    nextSchedule = new Date();
    nextSchedule.setDate(nextSchedule.getDate() + 1);
    nextSchedule.setHours(9, 0, 0, 0);
  }

  return nextSchedule;
}

module.exports = {
  generatePost,
  getNextScheduleTime,
  AGILE_BRAND,
  MARKET_THEMES,
};
