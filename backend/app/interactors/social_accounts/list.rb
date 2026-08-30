# frozen_string_literal: true
module SocialAccounts
  class List
    include Interactor
    def call = context.social_accounts = context.organization.social_accounts.order(created_at: :desc)
  end
end
