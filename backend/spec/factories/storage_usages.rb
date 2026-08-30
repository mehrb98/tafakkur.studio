# frozen_string_literal: true

FactoryBot.define do
  factory :storage_usage do
    organization
    total_bytes { 0 }
    file_count { 0 }
  end
end
