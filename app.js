require("dotenv").config();
const cron = require("node-cron");
const { generatePost } = require("./post-generator");
const BufferPublisher = require("./buffer-publisher");

// Configurações
const BUFFER_API_KEY = process.env.BUFFER_API_KEY;
const INSTAGRAM_PROFILE_ID = process.env.INSTAGRAM_PROFILE_ID;
const LINKEDIN_PROFILE_ID = process.env.LINKEDIN_PROFILE_ID;

// Validar credenciais
if (!BUFFER_API_KEY || !INSTAGRAM_PROFILE_ID || !LINKEDIN_PROFILE_ID) {
  console.error("❌ Credenciais não configuradas. Defina as variáveis de ambiente:");
  console.error("  - BUFFER_API_KEY");
  console.error("  - INSTAGRAM_PROFILE_ID");
  console.error("  - LINKEDIN_PROFILE_ID");
  process.exit(1);
}

const publisher = new BufferPublisher(BUFFER_API_KEY, {
  instagram: INSTAGRAM_PROFILE_ID,
  linkedin: LINKEDIN_PROFILE_ID,
});

// Histórico de posts gerados
let postsHistory = [];

// Log formatado
function log(message, type = "info") {
  const timestamp = new Date().toLocaleString("pt-BR");
  const prefix = {
    success: "✅",
    error: "❌",
    info: "ℹ️",
    warning: "⚠️",
  }[type];

  console.log(`${prefix} [${timestamp}] ${message}`);
}

async function generateAndPublishPost() {
  try {
    log("Gerando novo post...", "info");

    // Gera post inteligente
    const post = await generatePost();
    log(`Post gerado: "${post.title}"`, "success");

    // Publica em ambas plataformas
    log("Publicando no Instagram e LinkedIn...", "info");
    const result = await publisher.publishBoth(post);

    // Armazena no histórico
    postsHistory.push({
      ...result,
      timestamp: new Date(),
    });

    log(`✨ Post publicado com sucesso!`, "success");
    log(`  📱 Instagram: Agendado para ${post.scheduledFor}`, "success");
    log(`  💼 LinkedIn: Agendado para ${post.scheduledFor}`, "success");
    log(`  📝 Tema: ${post.theme}`, "success");

    return result;
  } catch (error) {
    log(`Erro ao gerar/publicar post: ${error.message}`, "error");
    throw error;
  }
}

async function checkScheduledPosts() {
  try {
    const posts = await publisher.getScheduledPosts();
    log(`📊 ${posts.length} posts agendados no Buffer`, "info");
    return posts;
  } catch (error) {
    log(`Erro ao verificar posts agendados: ${error.message}`, "error");
  }
}

// Scheduler: 4 posts por dia
// 09:00, 12:30, 15:00, 18:00
function setupScheduler() {
  log("⏰ Configurando agendador...", "info");

  // 09:00 - Post 1
  cron.schedule("0 9 * * *", async () => {
    log("🚀 POST 1/4 - Executando...", "warning");
    await generateAndPublishPost();
  });

  // 12:30 - Post 2
  cron.schedule("30 12 * * *", async () => {
    log("🚀 POST 2/4 - Executando...", "warning");
    await generateAndPublishPost();
  });

  // 15:00 - Post 3
  cron.schedule("0 15 * * *", async () => {
    log("🚀 POST 3/4 - Executando...", "warning");
    await generateAndPublishPost();
  });

  // 18:00 - Post 4
  cron.schedule("0 18 * * *", async () => {
    log("🚀 POST 4/4 - Executando...", "warning");
    await generateAndPublishPost();
  });

  log("✅ Agendador configurado para 4 posts/dia (09h, 12h30, 15h, 18h)", "success");
}

// Verificação periódica a cada 6 horas
function setupHealthCheck() {
  cron.schedule("0 */6 * * *", async () => {
    log("🏥 Verificação de saúde do sistema...", "info");
    await checkScheduledPosts();
  });

  log("✅ Health check configurado (a cada 6 horas)", "success");
}

// Servidor HTTP (para Railway ter um health check)
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.json({
    status: "running",
    service: "AGILE RH Instagram/LinkedIn Scheduler",
    uptime: process.uptime(),
    postsGenerated: postsHistory.length,
    nextSchedules: [
      "09:00 - Post 1",
      "12:30 - Post 2",
      "15:00 - Post 3",
      "18:00 - Post 4",
    ],
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date() });
});

app.get("/stats", (req, res) => {
  res.json({
    postsGenerated: postsHistory.length,
    history: postsHistory.slice(-10), // Últimos 10 posts
  });
});

const PORT = process.env.PORT || 3000;

// Inicia servidor
app.listen(PORT, () => {
  log(`🌐 Servidor rodando na porta ${PORT}`, "success");
  log(`📍 Health check: http://localhost:${PORT}/health`, "info");
  log(`📊 Stats: http://localhost:${PORT}/stats`, "info");
});

// Inicia agendadores
log("════════════════════════════════════════════", "info");
log("🚀 AGILE RH - INSTAGRAM/LINKEDIN SCHEDULER", "info");
log("════════════════════════════════════════════", "info");

setupScheduler();
setupHealthCheck();

// Gera um post de teste na inicialização (opcional)
(async () => {
  log("🧪 Gerando post de teste na inicialização...", "warning");
  try {
    await generateAndPublishPost();
  } catch (error) {
    log("Falha no post de teste (não crítico)", "warning");
  }
})();

log("✅ Sistema operacional!", "success");
log("📱 Aguardando próximas execuções programadas...", "info");
