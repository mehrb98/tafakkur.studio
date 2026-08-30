# frozen_string_literal: true
FactoryBot.define do
  factory :video do
    organization
    title { "Draft animation" }
    status { "draft" }
  end
end
