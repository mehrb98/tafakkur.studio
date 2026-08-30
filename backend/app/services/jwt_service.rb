# frozen_string_literal: true

# Encodes and decodes access tokens (HS256).
class JwtService
  ALGORITHM = "HS256"
  ACCESS_TOKEN_TTL = 15.minutes

  class << self
    def encode(user)
      now = Time.current.to_i

      payload = {
        sub: user.id,
        organization_id: user.organization_id,
        jti: SecureRandom.uuid,
        iat: now,
        exp: now + ACCESS_TOKEN_TTL.to_i
      }

      [JWT.encode(payload, secret, ALGORITHM), payload]
    end

    def decode(token)
      JWT.decode(token, secret, true, algorithm: ALGORITHM).first
    rescue JWT::DecodeError
      nil
    end

    def secret
      ENV.fetch("JWT_SECRET")
    end
  end
end
