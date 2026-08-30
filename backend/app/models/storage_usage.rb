# frozen_string_literal: true

class StorageUsage < ApplicationRecord
  belongs_to :organization

  validates :organization_id, uniqueness: true
end
