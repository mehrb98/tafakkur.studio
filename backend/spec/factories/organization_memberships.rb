# frozen_string_literal: true

FactoryBot.define do
  factory :organization_membership do
    user
    organization { user.organization }
    permission
  end
end
