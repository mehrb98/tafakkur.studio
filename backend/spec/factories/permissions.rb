# frozen_string_literal: true

FactoryBot.define do
  factory :permission do
    sequence(:key) { |n| "permission.#{n}" }
    description { "Permission description" }

    trait :storage_view do
      key { "storage.view" }
      description { "View storage" }
    end

    trait :storage_upload do
      key { "storage.upload" }
      description { "Upload storage" }
    end

    trait :storage_delete do
      key { "storage.delete" }
      description { "Delete storage" }
    end

    trait :storage_manage do
      key { "storage.manage" }
      description { "Manage storage" }
    end
  end
end
