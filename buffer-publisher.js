const axios = require("axios");

class BufferPublisher {
  constructor(apiKey, profileIds) {
    this.apiKey = apiKey;
    this.profileIds = profileIds; // { instagram: "id", linkedin: "id" }
    this.baseUrl = "https://api.bufferapp.com/1";
  }

  async publishToInstagram(post) {
    return this.publishToBuffer(post, "instagram");
  }

  async publishToLinkedIn(post) {
    return this.publishToBuffer(post, "linkedin");
  }

  async publishToBuffer(post, platform) {
    const profileId = this.profileIds[platform];
    
    if (!profileId) {
      throw new Error(`Profile ID não encontrado para ${platform}`);
    }

    const copy = platform === "instagram" ? post.instagram_copy : post.linkedin_copy;
    const hashtags = post.hashtags ? post.hashtags.join(" ") : "";
    const fullText = `${copy}\n\n${hashtags}\n\n${post.cta}`;

    try {
      const response = await axios.post(
        `${this.baseUrl}/updates/create.json`,
        {
          profile_ids: [profileId],
          text: fullText,
          now: false, // Agenda ao invés de publicar imediatamente
          scheduled_at: Math.floor(new Date(post.scheduledFor).getTime() / 1000),
        },
        {
          params: {
            access_token: this.apiKey,
          },
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        }
      );

      return {
        success: true,
        platform,
        postId: response.data.updates?.[0]?.id,
        scheduledFor: post.scheduledFor,
        response: response.data,
      };
    } catch (error) {
      console.error(`Erro ao publicar no ${platform}:`, error.response?.data || error.message);
      throw error;
    }
  }

  async publishBoth(post) {
    try {
      const instagramResult = await this.publishToInstagram(post);
      const linkedInResult = await this.publishToLinkedIn(post);

      return {
        success: true,
        instagram: instagramResult,
        linkedin: linkedInResult,
        post,
      };
    } catch (error) {
      console.error("Erro ao publicar em ambas plataformas:", error);
      throw error;
    }
  }

  async getScheduledPosts() {
    try {
      const response = await axios.get(
        `${this.baseUrl}/updates/pending.json`,
        {
          params: {
            access_token: this.apiKey,
          },
        }
      );

      return response.data.updates || [];
    } catch (error) {
      console.error("Erro ao obter posts agendados:", error);
      throw error;
    }
  }
}

module.exports = BufferPublisher;
