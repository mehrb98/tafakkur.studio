# frozen_string_literal: true
module SocialAccounts
  class RefreshToken
    include Interactor
    def call
      account = context.organization.social_accounts.find_by(id: context.account_id)
      return context.fail!(error_code: "not_found", error_message: "Social account not found") unless account
      tokens = Social::AdapterFactory.for(account.platform).exchange_token(account_name: account.account_name)
      account.update!(tokens.slice(:access_token, :refresh_token, :token_expires_at).merge(status: "connected")); context.social_account = account
    end
  end
end
