# frozen_string_literal: true

module Auth
  class RefreshToken
    include Interactor

    delegate :raw_token, to: :context

    def call
      context.fail!(error_code: "unauthorized", error_message: "Invalid refresh token") if raw_token.blank?

      record = ::RefreshToken.find_by_raw_token(raw_token)
      context.fail!(error_code: "unauthorized", error_message: "Invalid refresh token") if record.nil?

      unless record.active?
        context.fail!(error_code: "unauthorized", error_message: "Invalid refresh token")
      end

      rotate!(record)
    end

    private

    def rotate!(record)
      user = record.user

      ActiveRecord::Base.transaction do
        raw_refresh, new_record = ::RefreshToken.issue!(user: user)
        record.revoke!

        context.refresh_token = raw_refresh
        context.refresh_record = new_record
      end

      context.user = user
      context.access_token, context.access_payload = JwtService.encode(user)
    end
  end
end
