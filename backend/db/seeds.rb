# frozen_string_literal: true

abort("Refusing to seed a production database.") if Rails.env.production?

puts "Seeding Tafakkur Studio..."

ActiveRecord::Base.transaction do
  Permission::ALL_KEYS.each do |key|
    Permission.find_or_create_by!(key: key) do |permission|
      permission.description = key.tr(".", " ").capitalize
    end
  end

  org = Organization.find_or_create_by!(slug: "studio") do |organization|
    organization.name = "Tafakkur Studio"
  end

  admin = User.find_or_create_by!(email: "admin@studio.local") do |user|
    user.name = "Studio Admin"
    user.organization = org
    user.password = "StudioAdmin123!"
    user.password_confirmation = "StudioAdmin123!"
  end

  Permission::ALL_KEYS.each do |key|
    permission = Permission.find_by!(key: key)
    OrganizationMembership.find_or_create_by!(
      user: admin,
      organization: org,
      permission: permission
    )
  end

  if ActiveRecord::Base.connection.data_source_exists?(:storage_lifecycle_rules)
    StorageLifecycleRule.find_or_create_by!(organization: org) do |rule|
      rule.temporary_retention_days = 7
      rule.failed_retention_days = 30
      rule.unused_archive_days = 90
      rule.auto_apply = false
    end
  end
end

puts <<~MSG

  Seed complete.
  Organization: Tafakkur Studio (studio)
  Admin email:  admin@studio.local
  Admin password: StudioAdmin123!

MSG
