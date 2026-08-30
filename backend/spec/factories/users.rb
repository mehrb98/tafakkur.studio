# frozen_string_literal: true

FactoryBot.define do
  factory :user do
    organization
    sequence(:email) { |n| "user#{n}@studio.local" }
    name { "Studio User" }
    password { "StudioAdmin123!" }
    password_confirmation { "StudioAdmin123!" }

    trait :with_all_storage_permissions do
      after(:create) do |user|
        Permission::STORAGE_KEYS.each do |key|
          permission = Permission.find_or_create_by!(key: key) do |p|
            p.description = key
          end
          OrganizationMembership.find_or_create_by!(
            user: user,
            organization: user.organization,
            permission: permission
          )
        end
      end
    end
  end
end
