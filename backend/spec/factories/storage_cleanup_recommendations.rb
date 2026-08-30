# frozen_string_literal: true

FactoryBot.define do
  factory :storage_cleanup_recommendation do
    organization
    category { "duplicates" }
    file_ids { [] }
    total_bytes { 0 }
    recommendation { "Delete duplicate files" }
    status { "pending" }
    score { 0.0 }
    metadata { {} }
  end
end
