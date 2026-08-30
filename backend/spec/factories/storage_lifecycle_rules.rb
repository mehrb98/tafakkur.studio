# frozen_string_literal: true

FactoryBot.define do
  factory :storage_lifecycle_rule do
    organization
    temporary_retention_days { 7 }
    failed_retention_days { 30 }
    unused_archive_days { 90 }
    auto_apply { false }
  end
end
