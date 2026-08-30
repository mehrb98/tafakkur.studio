# frozen_string_literal: true

require "net/http"
require "json"
require "uri"

module AiService
  class Client
    def start_generation(payload)
      post("/v1/workflows/generate", payload)
    end

    def run_agent(name, payload)
      post("/v1/agents/#{name}/run", payload)
    end

    private

    def post(path, payload)
      base = ENV.fetch("AI_SERVICE_URL", "http://localhost:8000")
      uri = URI.join("#{base.chomp('/')}/", path.sub(%r{\A/}, ""))
      http = Net::HTTP.new(uri.host, uri.port)
      http.use_ssl = uri.scheme == "https"
      http.open_timeout = 5
      http.read_timeout = 120

      request = Net::HTTP::Post.new(uri)
      request["Content-Type"] = "application/json"
      request["Accept"] = "application/json"
      token = ENV["AI_SERVICE_INTERNAL_TOKEN"].presence || ENV["AI_CALLBACK_TOKEN"].presence
      request["X-AI-Service-Token"] = token if token
      request.body = payload.to_json

      response = http.request(request)
      
      unless response.is_a?(Net::HTTPSuccess)
        raise "AI service request failed: #{response.code} #{response.body.to_s.truncate(500)}"
      end

      JSON.parse(response.body)
    end
  end
end
