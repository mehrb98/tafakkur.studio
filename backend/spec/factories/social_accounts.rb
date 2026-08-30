# frozen_string_literal: true
FactoryBot.define do
  factory :social_account do
    organization
    platform { "youtube" }
    account_name { "Studio channel" }
    external_account_id { "youtube-studio" }
    status { "connected" }
  end
end
