# frozen_string_literal: true

module Auth
  class Login
    include Interactor

    delegate :email, :password, to: :context

    def call
      user = User.find_by(email: email.to_s.downcase.strip)

      unless user&.valid_password?(password)
        context.fail!(error_code: "unauthorized", error_message: "Invalid email or password")
      end

      access_token, payload = JwtService.encode(user)
      raw_refresh, refresh_record = ::RefreshToken.issue!(user: user)

      context.user = user
      context.access_token = access_token
      context.access_payload = payload
      context.refresh_token = raw_refresh
      context.refresh_record = refresh_record
    end
  end
end
