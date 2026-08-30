# frozen_string_literal: true

module Users
  class ShowProfile
    include Interactor

    def call
      user = context.current_user
      context.fail!(error_code: "unauthorized", error_message: "Not authenticated") if user.nil?

      context.user = user
      context.permissions = user.permission_keys
    end
  end
end
