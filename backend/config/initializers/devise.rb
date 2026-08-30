# frozen_string_literal: true

Devise.setup do |config|
  config.mailer_sender = ENV.fetch("MAILER_FROM", "noreply@studio.local")

  require "devise/orm/active_record"

  config.case_insensitive_keys = [:email]
  config.strip_whitespace_keys = [:email]

  # API-only: skip session storage for HTTP auth strategies.
  config.skip_session_storage = [:http_auth]

  config.stretches = Rails.env.test? ? 1 : 12
  config.reconfirmable = false
  config.expire_all_remember_me_on_sign_out = true
  config.password_length = 8..128
  config.email_regexp = /\A[^@\s]+@[^@\s]+\z/
  config.reset_password_within = 6.hours

  # No HTML navigational formats for an API.
  config.navigational_formats = []

  config.sign_out_via = :delete
  config.responder.error_status = :unprocessable_entity
  config.responder.redirect_status = :see_other
end
