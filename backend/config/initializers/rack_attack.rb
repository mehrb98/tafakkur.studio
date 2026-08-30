# frozen_string_literal: true

module Rack
  class Attack
    ### General throttle: 300 requests per 5 minutes per IP
    throttle("req/ip", limit: 300, period: 5.minutes) do |req|
      next if req.path == "/up" || req.path == "/health"

      req.ip
    end

    ### Auth sign-in: 5 attempts per minute per IP
    throttle("auth/sign_in/ip", limit: 5, period: 1.minute) do |req|
      req.ip if req.path == "/api/v1/auth/sign_in" && req.post?
    end

    ### Signed URL generation: 60 per minute per IP
    throttle("storage/signed_url/ip", limit: 60, period: 1.minute) do |req|
      req.ip if req.path.match?(%r{\A/api/v1/storage/files/[^/]+/signed_url\z}) && req.post?
    end

    self.throttled_responder = lambda do |_request|
      body = {
        error: {
          code: "rate_limit_exceeded",
          message: "Too many requests. Please try again later.",
          details: []
        }
      }.to_json

      [429, { "Content-Type" => "application/json" }, [body]]
    end
  end
end

Rack::Attack.enabled = !Rails.env.test?
