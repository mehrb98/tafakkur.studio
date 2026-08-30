# frozen_string_literal: true
module SocialAccounts
  class Disconnect
    include Interactor
    def call
      account = context.organization.social_accounts.find_by(id: context.account_id)
      return context.fail!(error_code: "not_found", error_message: "Social account not found") unless account
      account.update!(status: "disconnected", access_token: nil, refresh_token: nil); context.social_account = account
    end
  end
end
