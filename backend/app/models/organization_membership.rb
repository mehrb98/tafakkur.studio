# frozen_string_literal: true

class OrganizationMembership < ApplicationRecord
  belongs_to :user
  belongs_to :organization
  belongs_to :permission

  validates :user_id, uniqueness: { scope: %i[organization_id permission_id] }
end
