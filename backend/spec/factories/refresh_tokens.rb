# frozen_string_literal: true

FactoryBot.define do
  factory :refresh_token do
    user
    token_digest { RefreshToken.digest(SecureRandom.urlsafe_base64(64)) }
    jti { SecureRandom.uuid }
    expires_at { 7.days.from_now }
  end
end
