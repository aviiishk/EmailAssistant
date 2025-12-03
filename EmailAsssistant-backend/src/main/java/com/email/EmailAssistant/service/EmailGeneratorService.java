package com.email.EmailAssistant.service;

import com.email.EmailAssistant.dtos.EmailRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import tools.jackson.databind.JsonNode;
import tools.jackson.databind.ObjectMapper;

@Service
public class EmailGeneratorService {

    private final WebClient webClient;
    private final String apiKey;

    public EmailGeneratorService(WebClient.Builder webClientBuilder,
                                 @Value("${gemini.api.url}") String baseUrl,
                                 @Value("${gemini.api.key}") String geminiApiKey) {
        this.webClient = webClientBuilder.baseUrl(baseUrl).build();
        this.apiKey = geminiApiKey;
    }



    public String generateEmailReply(EmailRequest emailRequest) {

        //build prompt
        String prompt = buildPrompt(emailRequest);

        //prepare raw json body/request body that matches gemini request
        String request = String.format("""
                {
                    "contents": [
                      {
                        "parts": [
                          {
                            "text": "%s"
                          }
                        ]
                      }
                    ]
                  }
                """,prompt);


        //send request
        String response = webClient.post()
                .uri(uriBuilder -> uriBuilder.path("/v1beta/models/gemini-2.0-flash:generateContent").build())
                .header("X-goog-api-key",apiKey)
                .header("Content-Type","application/json")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        //extract response
         return extractResponseContent(response);
    }

    private String extractResponseContent(String response) {
        try{
            ObjectMapper mapper = new ObjectMapper();
            JsonNode root = mapper.readTree(response);
            return root.path("candidates")
                    .get(0).
                    path("content")
                    .path("parts")
                    .get(0)
                    .path("text")
                    .asText();
        }catch (Exception e){
            throw new RuntimeException("Failed to parse Gemini response: " + e.getMessage());
        }
    }

    private String buildPrompt(EmailRequest emailRequest) {
        StringBuilder prompt = new StringBuilder();

        prompt.append("""
        You are an expert email writer. Your job is to generate a polished, clear, and professional email reply.
        
        Follow these rules:
        - Maintain clarity, politeness, and professionalism.
        - Do not add subject on reply
        - Keep the reply concise but well-structured.
        - Ensure the tone matches the requested style.
        - Fix grammar, refine sentences, and improve readability.
        - Maintain context accuracy.
        - If the original email sounds rude, respond politely and diplomatically.
        - Do NOT repeat the original email unless necessary.
        - Respond as if you are replying directly to the sender.
        
        """);

        if (emailRequest.getTone() != null && !emailRequest.getTone().isEmpty()) {
            prompt.append("Required tone: ")
                    .append(emailRequest.getTone())
                    .append(" tone.\n\n");
        } else {
            prompt.append("Required tone: Neutral professional tone.\n\n");
        }

        prompt.append("Original email received:\n")
                .append(emailRequest.getEmailContent())
                .append("\n\n")
                .append("Write the best possible reply:");

        return prompt.toString();
    }

}
