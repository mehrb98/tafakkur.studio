# frozen_string_literal: true
module SocialAccounts
  class Validate
    include Interactor
    def call
      context.social_account = context.organization.social_accounts.find_by(id: context.social_account_id)
      return context.fail!(error_code: "not_found", error_message: "Social account not found") unless context.social_account
      context.fail!(error_code: "invalid_state", error_message: "Social account is not connected") unless context.social_account.status == "connected"
    end
  end
end
