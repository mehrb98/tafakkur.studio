# frozen_string_literal: true
module SocialAccounts
  class Connect
    include Interactor
    def call
      adapter = Social::AdapterFactory.for(context.platform)
      tokens = adapter.exchange_token(code: context.code, account_name: context.account_name)
      account = context.organization.social_accounts.find_or_initialize_by(platform: context.platform, external_account_id: tokens[:external_account_id])
      account.assign_attributes(tokens.merge(account_name: context.account_name, status: "connected"))
      return context.fail!(error_code: "validation_error", error_message: account.errors.full_messages.to_sentence) unless account.save
      context.social_account = account
    rescue ArgumentError => e
      context.fail!(error_code: "validation_error", error_message: e.message)
    end
  end
end
